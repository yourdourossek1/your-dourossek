#!/usr/bin/env python3
"""
Your Dourosek — Automated Scraper & Sync Script (sync.py)
---------------------------------------------------------
Fetches educational resources, PDF download links, BAC exams, study plans,
university/military orientation guides, and BAC 2027 news from:
    https://www.bac-story.com

Explicitly skips `/experiences` (student testimonials).
Preserves the exact `data.json` array schema expected by:
    - index.html
    - download.html?id=...
    - orientation.html
    - plans.html
    - admin.html

Usage:
    python sync.py                 # Full sync (updates data.json and news.json)
    python sync.py --limit 100     # Quick test sync (max 100 sitemap URLs)
    python sync.py --dry-run       # Preview without writing files
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

BASE_URL = "https://www.bac-story.com"
SITEMAP_URL = f"{BASE_URL}/sitemap.xml"
DATA_FILE = Path(__file__).resolve().parent / "data.json"
NEWS_FILE = Path(__file__).resolve().parent / "news.json"
STATE_FILE = Path(__file__).resolve().parent / ".sync_state.json"

USER_AGENT = "Mozilla/5.0 (compatible; YourDourosekSync/1.0; +https://github.com/Zakiazer/your-dourosek)"

# Sections to include from sitemap.xml
INCLUDED_PREFIXES = (
    "/resources/",
    "/topics/",
    "/bac-2026",
    "/oqba/",
    "/plans/",
    "/university/military-guide",
    "/university/averages-of-acceptance",
    "/university/ministry-guide",
)

# Sections explicitly excluded (user does not want /experiences)
EXCLUDED_PREFIXES = (
    "/experiences",
    "/about",
    "/advertise",
    "/contact",
    "/contribute",
    "/feedback",
    "/privacy",
    "/support",
    "/apps-script",
    "/scratch",
    "/api/",
    "/.github/",
)

# Ignore image / asset extensions when detecting downloadable files
IGNORED_EXTS = (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".ico", ".css", ".js", ".mp3")

STREAM_LABELS = {
    "sciences": "علوم تجريبية",
    "math": "رياضيات",
    "tech": "تقني رياضي",
    "gestion": "تسيير واقتصاد",
    "letters": "آداب وفلسفة",
    "languages": "لغات أجنبية",
    "all": "جميع الشعب",
}

SUBJECT_MAP = {
    "arabic": "لغة عربية",
    "arabe": "لغة عربية",
    "math": "رياضيات",
    "matheleme": "رياضيات",
    "maths": "رياضيات",
    "physique": "فيزياء",
    "physics": "فيزياء",
    "science": "علوم طبيعية",
    "sciences": "علوم طبيعية",
    "sci": "علوم طبيعية",
    "snv": "علوم طبيعية",
    "philo": "فلسفة",
    "philosophie": "فلسفة",
    "histoire-geo": "تاريخ وجغرافيا",
    "his-geo": "تاريخ وجغرافيا",
    "hist-geo": "تاريخ وجغرافيا",
    "history": "تاريخ وجغرافيا",
    "geo": "تاريخ وجغرافيا",
    "english": "إنجليزية",
    "anglais": "إنجليزية",
    "french": "فرنسية",
    "francais": "فرنسية",
    "islamic": "علوم إسلامية",
    "islamique": "علوم إسلامية",
    "chari3a": "علوم إسلامية",
    "accounting": "تسيير محاسبي ومالي",
    "compta": "تسيير محاسبي ومالي",
    "comptabilite": "تسيير محاسبي ومالي",
    "economics": "اقتصاد ومناجمنت",
    "economie": "اقتصاد ومناجمنت",
    "eco": "اقتصاد ومناجمنت",
    "law": "قانون",
    "loi": "قانون",
    "droit": "قانون",
    "spanish": "لغة إسبانية",
    "espagnol": "لغة إسبانية",
    "german": "لغة ألمانية",
    "allemand": "لغة ألمانية",
    "italian": "لغة إيطالية",
    "italien": "لغة إيطالية",
    "civil": "هندسة مدنية",
    "genie-civil": "هندسة مدنية",
    "electrical": "هندسة كهربائية",
    "genie-electrique": "هندسة كهربائية",
    "mechanical": "هندسة ميكانيكية",
    "genie-mecanique": "هندسة ميكانيكية",
    "process": "هندسة الطرائق",
    "genie-procedes": "هندسة الطرائق",
    "tamazight": "لغة أمازيغية",
}

DRIVE_ID_RE = re.compile(r"(?:/d/|id=)([a-zA-Z0-9_-]{18,})")
YEAR_RE = re.compile(r"\b(201[5-9]|202[0-9])\b")


def make_session() -> requests.Session:
    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT, "Accept-Language": "ar,fr;q=0.8,en;q=0.6"})
    retry = Retry(
        total=3,
        backoff_factor=0.6,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET"],
    )
    adapter = HTTPAdapter(max_retries=retry, pool_connections=20, pool_maxsize=20)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    return session


def fetch_sitemap(session: requests.Session) -> list[dict[str, str]]:
    """Returns list of {'url': ..., 'lastmod': ...} from sitemap.xml."""
    resp = session.get(SITEMAP_URL, timeout=20)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "xml")
    entries: list[dict[str, str]] = []
    for url_tag in soup.find_all("url"):
        loc = url_tag.find("loc")
        if not loc or not loc.text:
            continue
        url = loc.text.strip()
        lastmod_tag = url_tag.find("lastmod")
        lastmod = lastmod_tag.text.strip() if lastmod_tag and lastmod_tag.text else ""
        entries.append({"url": url, "lastmod": lastmod})
    return entries


def is_excluded(path: str) -> bool:
    return any(path.startswith(p) for p in EXCLUDED_PREFIXES)


def is_resource_candidate(path: str) -> bool:
    if is_excluded(path):
        return False
    return any(path.startswith(p) for p in INCLUDED_PREFIXES)


def is_news_candidate(path: str) -> bool:
    if is_excluded(path):
        return False
    return path == "/news" or path.startswith("/news/")


def extract_drive_id(url: str) -> str | None:
    match = DRIVE_ID_RE.search(url)
    return match.group(1) if match else None


def normalize_download_key(url: str) -> str:
    """Returns a stable deduplication key for any download URL."""
    if "drive.google.com" in url:
        did = extract_drive_id(url)
        if did:
            return f"gdrive:{did}"
    return url.split("#")[0].rstrip("/").lower()


def detect_stream(path: str, text: str) -> str:
    p = path.lower()
    if any(k in p for k in ("/math/", "/mt/", "matheleme", "-math", "/m/")):
        if "matheleme" in p or "/math/" in p or "-matheleme" in p:
            # Distinguish /resources/sci/math (subject) vs /resources/math/ (stream)
            parts = [seg for seg in p.split("/") if seg]
            if len(parts) >= 2 and parts[1] in ("math", "matheleme", "m"):
                return "math"
            if "matheleme" in p:
                return "math"
    if any(k in p for k in ("/sci/", "-sci", "/se/")):
        return "sciences"
    if any(k in p for k in ("/tech/", "/tm/", "-tech", "/tech-math/")):
        return "tech"
    if any(k in p for k in ("/ge/", "-ge", "/gestion/")):
        return "gestion"
    if any(k in p for k in ("/lp/", "-lp", "/letters/", "/philo-stream/")):
        return "letters"
    if any(k in p for k in ("/le/", "-le", "/lang/")):
        return "languages"

    # Fallback to Arabic text hints
    if "علوم تجريبية" in text:
        return "sciences"
    if "تقني رياضي" in text:
        return "tech"
    if "تسيير واقتصاد" in text:
        return "gestion"
    if "آداب وفلسفة" in text:
        return "letters"
    if "لغات أجنبية" in text:
        return "languages"
    if "شعبة الرياضيات" in text or "شعبة رياضيات" in text:
        return "math"
    return "all"


def detect_subject(path: str, title: str, stream: str) -> str:
    p = path.lower()
    if p.startswith("/university/"):
        return "توجيه جامعي"
    if p.startswith("/plans/"):
        return "خطط وتحديات"

    parts = [seg for seg in p.split("/") if seg]
    for seg in parts:
        # Check exact match or hyphenated tokens
        if seg in SUBJECT_MAP:
            # Avoid mistaking stream segment 'sci' or 'math' when a more specific subject follows
            if seg in ("sci", "math") and any(t in SUBJECT_MAP and t not in ("sci", "math") for t in parts):
                continue
            return SUBJECT_MAP[seg]
        for token in seg.split("-"):
            if token in SUBJECT_MAP and token not in ("sci", "math"):
                return SUBJECT_MAP[token]

    # Arabic title fallback
    arabic_checks = [
        ("هندسة مدنية", "هندسة مدنية"),
        ("هندسة كهربائية", "هندسة كهربائية"),
        ("هندسة ميكانيكية", "هندسة ميكانيكية"),
        ("هندسة الطرائق", "هندسة الطرائق"),
        ("تسيير محاسبي", "تسيير محاسبي ومالي"),
        ("محاسب", "تسيير محاسبي ومالي"),
        ("اقتصاد", "اقتصاد ومناجمنت"),
        ("قانون", "قانون"),
        ("علوم طبيعية", "علوم طبيعية"),
        ("علوم الطبيعة", "علوم طبيعية"),
        ("فيزياء", "فيزياء"),
        ("علوم فيزيائية", "فيزياء"),
        ("رياضيات", "رياضيات"),
        ("فلسفة", "فلسفة"),
        ("تاريخ", "تاريخ وجغرافيا"),
        ("جغرافيا", "تاريخ وجغرافيا"),
        ("لغة عربية", "لغة عربية"),
        ("الأدب العربي", "لغة عربية"),
        ("إنجليزية", "إنجليزية"),
        ("انجليزية", "إنجليزية"),
        ("فرنسية", "فرنسية"),
        ("إسلامية", "علوم إسلامية"),
        ("اسلامية", "علوم إسلامية"),
        ("إسبانية", "لغة إسبانية"),
        ("ألمانية", "لغة ألمانية"),
        ("إيطالية", "لغة إيطالية"),
    ]
    for needle, label in arabic_checks:
        if needle in title:
            return label

    if stream == "all":
        return "توجيه جامعي" if "جامع" in title or "عسكري" in title else "موارد عامة"
    return "موارد عامة"


def detect_category(path: str, title: str) -> str:
    p = path.lower()
    if p.startswith("/university/") or "دليل التجنيد" in title or "معدلات القبول" in title:
        return "أدلة وتوجيه جامعي"
    if p.startswith("/plans/"):
        return "خطط وتحديات"
    if p.startswith("/topics/") or p.startswith("/bac-") or p.startswith("/oqba/"):
        return "مواضيع البكالوريا"
    if any(k in title for k in ("موضوع بكالوريا", "تصحيح موضوع", "بكالوريا 20", "أشبال الأمة", "عقبة بن نافع")):
        return "مواضيع البكالوريا"
    if any(k in title for k in ("فرض", "اختبار", "فروض", "اختبارات")):
        return "فروض واختبارات"
    if any(k in title for k in ("تمرين", "تمارين", "سلسلة", "سلاسل")):
        return "سلاسل تمارين بالحل"
    return "ملخصات الدروس"


def detect_year(path: str, title: str, lastmod: str) -> str:
    for text in (title, path):
        match = YEAR_RE.search(text)
        if match:
            return match.group(1)
    if lastmod and len(lastmod) >= 4 and lastmod[:4].isdigit():
        return lastmod[:4]
    return "2027"


def clean_title(raw_title: str) -> str:
    title = re.sub(r"\s*\|\s*BAC\s*STORY.*$", "", raw_title, flags=re.IGNORECASE)
    title = re.sub(r"\s*[-–—]\s*BAC\s*STORY.*$", "", title, flags=re.IGNORECASE)
    title = re.sub(r"\s+", " ", title).strip()
    return title


def make_item_id(download_url: str, path: str) -> str:
    did = extract_drive_id(download_url)
    if did:
        short = hashlib.sha1(did.encode("utf-8")).hexdigest()[:10]
        return f"bs-{short}"
    short = hashlib.sha1(f"{path}:{download_url}".encode("utf-8")).hexdigest()[:10]
    return f"bs-{short}"


def extract_download_links(soup: BeautifulSoup) -> list[str]:
    links: list[str] = []
    seen: set[str] = set()

    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        if not href:
            continue
        low = href.lower()
        if any(low.split("?")[0].endswith(ext) for ext in IGNORED_EXTS):
            continue
        is_drive = "drive.google.com" in low and ("export=download" in low or "/file/d/" in low)
        is_pdf = low.split("?")[0].endswith(".pdf")
        if not (is_drive or is_pdf):
            continue

        # Prefer direct download form for Google Drive file links
        if "drive.google.com" in low and "/file/d/" in low and "export=download" not in low:
            did = extract_drive_id(href)
            if did:
                href = f"https://drive.google.com/uc?export=download&id={did}"

        key = normalize_download_key(href)
        if key not in seen:
            seen.add(key)
            links.append(href)

    # Also check embedded Google Drive preview iframes if no <a> link was found
    if not links:
        for iframe in soup.find_all("iframe", src=True):
            src = iframe["src"].strip()
            if "drive.google.com" in src.lower():
                did = extract_drive_id(src)
                if did:
                    dl = f"https://drive.google.com/uc?export=download&id={did}"
                    key = normalize_download_key(dl)
                    if key not in seen:
                        seen.add(key)
                        links.append(dl)

    return links


def scrape_resource_page(session: requests.Session, entry: dict[str, str]) -> tuple[str, list[dict[str, Any]]]:
    url = entry["url"]
    lastmod = entry.get("lastmod", "")
    path = urlparse(url).path

    try:
        resp = session.get(url, timeout=18)
        if resp.status_code != 200:
            return url, []
    except requests.RequestException:
        return url, []

    soup = BeautifulSoup(resp.text, "lxml")
    dl_links = extract_download_links(soup)
    if not dl_links:
        return url, []

    h1 = soup.find("h1")
    raw_title = h1.get_text(" ", strip=True) if h1 else (soup.title.string.strip() if soup.title and soup.title.string else path)
    title = clean_title(raw_title)
    if not title:
        title = path.strip("/").replace("-", " ")

    meta_desc = soup.find("meta", attrs={"name": "description"})
    desc = meta_desc.get("content", "") if meta_desc else ""
    combined = f"{title} {desc}"

    stream = detect_stream(path, combined)
    subject = detect_subject(path, title, stream)
    category = detect_category(path, title)
    year = detect_year(path, title, lastmod)
    date_added = lastmod[:10] if lastmod and len(lastmod) >= 10 else datetime.now(timezone.utc).strftime("%Y-%m-%d")

    items: list[dict[str, Any]] = []
    for idx, dl_url in enumerate(dl_links, start=1):
        item_title = title if len(dl_links) == 1 else f"{title} (ملف {idx})"
        items.append(
            {
                "id": make_item_id(dl_url, path),
                "title": item_title,
                "stream": stream,
                "streamLabel": STREAM_LABELS.get(stream, "جميع الشعب"),
                "subject": subject,
                "category": category,
                "year": year,
                "fileSize": "PDF",
                "dateAdded": date_added,
                "downloadUrl": dl_url,
            }
        )
    return url, items


def scrape_news_pages(session: requests.Session, entries: list[dict[str, str]]) -> list[dict[str, Any]]:
    news_items: list[dict[str, Any]] = []
    for entry in entries:
        url = entry["url"]
        path = urlparse(url).path
        lastmod = entry.get("lastmod", "") or datetime.now(timezone.utc).strftime("%Y-%m-%d")
        try:
            resp = session.get(url, timeout=18)
            if resp.status_code != 200:
                continue
        except requests.RequestException:
            continue

        soup = BeautifulSoup(resp.text, "lxml")
        h1 = soup.find("h1")
        title = clean_title(h1.get_text(" ", strip=True) if h1 else (soup.title.string or ""))
        meta_desc = soup.find("meta", attrs={"name": "description"})
        summary = meta_desc.get("content", "").strip() if meta_desc else ""
        if not title:
            continue

        slug = path.strip("/").replace("/", "-") or "news-home"
        category = "تسجيلات" if "تسجيل" in title else ("مواعيد الامتحانات" if "موعد" in title or "رزنامة" in title else "أخبار رسمية")
        news_items.append(
            {
                "id": f"bs-{slug}",
                "category": category,
                "date": lastmod[:10],
                "dateLabel": lastmod[:10],
                "urgent": "تسجيل" in title or "عاجل" in title,
                "title": title,
                "summary": summary,
                "tag": "BAC 2027",
                "sourceUrl": url,
            }
        )
    return news_items


def load_json_list(path: Path) -> list[dict[str, Any]]:
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        return []


def load_state() -> dict[str, str]:
    if not STATE_FILE.exists():
        return {}
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (json.JSONDecodeError, OSError):
        return {}


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync resources and news from bac-story.com into data.json")
    parser.add_argument("--limit", type=int, default=0, help="Limit number of resource pages to scrape (0 = all)")
    parser.add_argument("--max-workers", type=int, default=12, help="Concurrent HTTP workers (default: 12)")
    parser.add_argument("--force", action="store_true", help="Re-scrape URLs even if unchanged in .sync_state.json")
    parser.add_argument("--dry-run", action="store_true", help="Run without saving data.json, news.json, or state")
    args = parser.parse_args()

    start_time = time.time()
    session = make_session()

    print(f"[sync] Fetching sitemap: {SITEMAP_URL}")
    all_entries = fetch_sitemap(session)
    print(f"[sync] Total URLs in sitemap: {len(all_entries)}")

    resource_entries = [e for e in all_entries if is_resource_candidate(urlparse(e["url"]).path)]
    news_entries = [e for e in all_entries if is_news_candidate(urlparse(e["url"]).path)]

    # Explicitly confirm /experiences is excluded
    skipped_exp = sum(1 for e in all_entries if urlparse(e["url"]).path.startswith("/experiences"))
    print(f"[sync] Candidates -> resources: {len(resource_entries)}, news: {len(news_entries)}, skipped /experiences: {skipped_exp}")

    state = {} if args.force else load_state()
    pending_entries = [
        e for e in resource_entries
        if args.force or state.get(e["url"]) != (e.get("lastmod") or "seen")
    ]

    if args.limit > 0:
        pending_entries = pending_entries[: args.limit]

    print(f"[sync] Pages to fetch this run: {len(pending_entries)} (workers={args.max_workers})")

    existing_data = load_json_list(DATA_FILE)
    existing_ids = {str(item.get("id", "")) for item in existing_data}
    existing_dl_keys = {
        normalize_download_key(str(item.get("downloadUrl", "")))
        for item in existing_data
        if item.get("downloadUrl")
    }

    added_items: list[dict[str, Any]] = []
    updated_state = dict(state)

    if pending_entries:
        done_count = 0
        with ThreadPoolExecutor(max_workers=max(1, args.max_workers)) as pool:
            future_map = {
                pool.submit(scrape_resource_page, session, entry): entry
                for entry in pending_entries
            }
            for future in as_completed(future_map):
                entry = future_map[future]
                done_count += 1
                try:
                    url, items = future.result()
                    updated_state[url] = entry.get("lastmod") or "seen"
                    for item in items:
                        dl_key = normalize_download_key(item["downloadUrl"])
                        if item["id"] in existing_ids or dl_key in existing_dl_keys:
                            continue
                        existing_ids.add(item["id"])
                        existing_dl_keys.add(dl_key)
                        added_items.append(item)
                except Exception as exc:
                    print(f"[sync] WARN failed {entry['url']}: {exc}", file=sys.stderr)

                if done_count % 200 == 0 or done_count == len(pending_entries):
                    print(f"[sync] Progress: {done_count}/{len(pending_entries)} pages processed (+{len(added_items)} new files)")

    # Sync news into news.json (keeps data.json schema 100% pure for download.html & admin.html)
    existing_news = load_json_list(NEWS_FILE)
    existing_news_ids = {str(n.get("id", "")) for n in existing_news}
    fetched_news = scrape_news_pages(session, news_entries)
    added_news = [n for n in fetched_news if n["id"] not in existing_news_ids]

    elapsed = time.time() - start_time
    print(f"[sync] Finished in {elapsed:.1f}s -> +{len(added_items)} new files, +{len(added_news)} new news items")

    if args.dry_run:
        print("[sync] Dry-run enabled; no files written.")
        return 0

    if added_items:
        merged_data = added_items + existing_data
        # Sort newest first by dateAdded
        merged_data.sort(key=lambda x: str(x.get("dateAdded", "")), reverse=True)
        DATA_FILE.write_text(json.dumps(merged_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"[sync] Updated {DATA_FILE.name}: total {len(merged_data)} resources")
    else:
        print(f"[sync] No new resources detected; {DATA_FILE.name} unchanged ({len(existing_data)} total)")

    if added_news or not NEWS_FILE.exists():
        merged_news = added_news + existing_news
        merged_news.sort(key=lambda x: str(x.get("date", "")), reverse=True)
        NEWS_FILE.write_text(json.dumps(merged_news, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"[sync] Updated {NEWS_FILE.name}: total {len(merged_news)} news items")

    STATE_FILE.write_text(json.dumps(updated_state, ensure_ascii=False, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
