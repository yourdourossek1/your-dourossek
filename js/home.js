/* =====================================================================
   Your Dourosek — Main Page Logic (index.html)
   Countdown Timer, Live Search, 6-Stream Drill-Down & Latest Files
   ===================================================================== */

/**
 * لتعديل موعد بكالوريا 2027، توجه إلى متغير BAC_TARGET_DATE في ملف:
 * js/shared.js (محدد افتراضياً على 15 جوان 2027 الساعة 08:00 بتوقيت الجزائر)
 */

let allFiles = [];
let selectedStreamId = null;
let selectedSubject = "ALL";
let selectedCategory = "الكل";
let selectedNewsCategory = "الكل";
let showAllLatest = false;

document.addEventListener("DOMContentLoaded", () => {
  renderSharedLayout("home");
  startCountdown();
  renderStreamsGrid();
  setupDrilldownHandlers();
  renderNewsSection();
  loadSyncedNews();
  renderTopStudents();
  const tgCta = document.getElementById("community-telegram-cta");
  if (tgCta && typeof TELEGRAM_COMMUNITY_URL === "string") {
    tgCta.href = TELEGRAM_COMMUNITY_URL;
  }
  loadAllFiles();
});

/* ---------------------------------------------------------------------
   Live Countdown Timer to BAC 2027
   --------------------------------------------------------------------- */
function startCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date(BAC_TARGET_DATE).getTime();

  function tick() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    const heroDaysEl = document.getElementById("stat-days-left");
    if (heroDaysEl) heroDaysEl.textContent = String(days);
  }

  tick();
  setInterval(tick, 1000);
}

/* ---------------------------------------------------------------------
   Load Database (data.json)
   --------------------------------------------------------------------- */
async function loadAllFiles() {
  const latestGrid = document.getElementById("latest-files-grid");
  const badge = document.getElementById("total-files-badge");

  try {
    allFiles = await fetchDatabase();
    allFiles.sort((a, b) => String(b.dateAdded || "").localeCompare(String(a.dateAdded || "")));

    if (badge) {
      badge.textContent = `${allFiles.length} ملف متاح`;
    }

    const statFilesEl = document.getElementById("stat-files-count");
    if (statFilesEl) statFilesEl.textContent = String(allFiles.length);

    const uniqueSubjects = new Set(allFiles.map((f) => f.subject).filter(Boolean));
    const statSubjectsEl = document.getElementById("stat-subjects-count");
    if (statSubjectsEl && uniqueSubjects.size > 0) {
      statSubjectsEl.textContent = String(uniqueSubjects.size);
    }

    setupCatalogSection();
    renderStreamsGrid();
    renderLatestFiles();
  } catch (err) {
    if (latestGrid) {
      latestGrid.innerHTML = `
        <div class="col-span-full yd-surface rounded-2xl p-8 text-center">
          <p class="font-bold text-base mb-1">تعذر تحميل قاعدة البيانات (data.json)</p>
          <p class="text-sm yd-text-muted">تأكد من تشغيل الموقع عبر خادم محلي (مثل Live Server) أو استضافته على GitHub Pages / Cloudflare Pages.</p>
        </div>
      `;
    }
  }
}

/* ---------------------------------------------------------------------
   6 Algerian BAC Streams Grid
   --------------------------------------------------------------------- */
function renderStreamsGrid() {
  const grid = document.getElementById("streams-grid");
  if (!grid) return;

  grid.innerHTML = BAC_STREAMS.map((stream) => {
    const count = allFiles.filter((f) => f.stream === stream.id).length;
    const isActive = selectedStreamId === stream.id;

    return `
      <button
        type="button"
        data-stream-card="${stream.id}"
        class="text-right yd-surface yd-card-hover rounded-2xl p-5 flex items-start gap-4 cursor-pointer ${isActive ? "ring-2 ring-blue-600 dark:ring-sky-400" : ""}"
      >
        <div class="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${stream.accentLight} ${stream.accentDark}">
          ${stream.icon}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-lg font-extrabold truncate">${escapeHtml(stream.name)}</h3>
            <span class="text-xs font-bold yd-text-muted shrink-0">${allFiles.length ? `${count} ملف` : `${stream.subjects.length} مادة`}</span>
          </div>
          <p class="text-xs sm:text-sm yd-text-muted mt-1 leading-relaxed">
            ${escapeHtml(stream.shortDesc)}
          </p>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-stream-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openStreamDrilldown(btn.getAttribute("data-stream-card"));
    });
  });
}

/* ---------------------------------------------------------------------
   Interactive Drill-Down (Subjects -> Filter Tabs -> Files)
   --------------------------------------------------------------------- */
function setupDrilldownHandlers() {
  const closeBtn = document.getElementById("close-drilldown-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      selectedStreamId = null;
      document.getElementById("drilldown-section")?.classList.add("hidden");
      renderStreamsGrid();
    });
  }
}

function openStreamDrilldown(streamId) {
  const stream = getStreamById(streamId);
  if (!stream) return;

  selectedStreamId = streamId;
  selectedSubject = "ALL";
  selectedCategory = "الكل";

  renderStreamsGrid();

  const section = document.getElementById("drilldown-section");
  const titleEl = document.getElementById("drilldown-stream-title");
  const subtitleEl = document.getElementById("drilldown-stream-subtitle");

  if (titleEl) titleEl.textContent = `شعبة ${stream.name}`;
  if (subtitleEl) subtitleEl.textContent = `${stream.subjects.length} مادة دراسية — اضغط على أي مادة لتصفية الملفات حسب النوع`;

  renderSubjectsGrid(stream);
  renderCategoryTabs();
  renderDrilldownFiles(stream);

  section?.classList.remove("hidden");
  section?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSubjectsGrid(stream) {
  const container = document.getElementById("subjects-grid");
  if (!container) return;

  const totalStreamFiles = allFiles.filter((f) => f.stream === stream.id).length;

  const allBtn = `
    <button
      type="button"
      data-subject-btn="ALL"
      class="px-3.5 py-2.5 rounded-xl text-sm font-bold border text-right flex items-center justify-between gap-2 transition-all cursor-pointer ${
        selectedSubject === "ALL"
          ? "yd-accent-bg border-transparent shadow-sm"
          : "yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400"
      }"
    >
      <span class="truncate">جميع المواد</span>
      <span class="text-xs opacity-80 shrink-0">${totalStreamFiles}</span>
    </button>
  `;

  const subjectButtons = stream.subjects
    .map((subject) => {
      const count = allFiles.filter((f) => f.stream === stream.id && f.subject === subject).length;
      const isActive = selectedSubject === subject;
      return `
        <button
          type="button"
          data-subject-btn="${escapeHtml(subject)}"
          class="px-3.5 py-2.5 rounded-xl text-sm font-semibold border text-right flex items-center justify-between gap-2 transition-all cursor-pointer ${
            isActive
              ? "yd-accent-bg border-transparent font-bold shadow-sm"
              : "yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400"
          }"
        >
          <span class="truncate">${escapeHtml(subject)}</span>
          <span class="text-xs opacity-75 shrink-0">${count}</span>
        </button>
      `;
    })
    .join("");

  container.innerHTML = allBtn + subjectButtons;

  container.querySelectorAll("[data-subject-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSubject = btn.getAttribute("data-subject-btn");
      renderSubjectsGrid(stream);
      renderDrilldownFiles(stream);
    });
  });
}

function renderCategoryTabs() {
  const container = document.getElementById("category-tabs");
  if (!container) return;

  container.innerHTML = RESOURCE_CATEGORIES.map((category) => {
    const activeClass = selectedCategory === category ? "active" : "";
    return `
      <button
        type="button"
        data-category-tab="${escapeHtml(category)}"
        class="yd-tab shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${activeClass}"
      >
        ${escapeHtml(category)}
      </button>
    `;
  }).join("");

  container.querySelectorAll("[data-category-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedCategory = tab.getAttribute("data-category-tab");
      renderCategoryTabs();
      const stream = getStreamById(selectedStreamId);
      if (stream) renderDrilldownFiles(stream);
    });
  });
}

function renderDrilldownFiles(stream) {
  const grid = document.getElementById("drilldown-files-grid");
  const titleEl = document.getElementById("drilldown-results-title");
  const countEl = document.getElementById("drilldown-results-count");
  if (!grid) return;

  const filtered = allFiles.filter((file) => {
    const matchStream = file.stream === stream.id;
    const matchSubject = selectedSubject === "ALL" || file.subject === selectedSubject;
    const matchCategory = selectedCategory === "الكل" || file.category === selectedCategory;
    return matchStream && matchSubject && matchCategory;
  });

  if (titleEl) {
    titleEl.textContent =
      selectedSubject === "ALL"
        ? `ملفات شعبة ${stream.name} (${selectedCategory})`
        : `${selectedSubject} — ${selectedCategory}`;
  }
  if (countEl) {
    countEl.textContent = filtered.length > 36 ? `${filtered.length} نتيجة (يُعرض أول 36)` : `${filtered.length} نتيجة`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full yd-surface-alt rounded-2xl p-8 text-center">
        <p class="font-bold mb-1">لا توجد ملفات مطابقة لهذا التصنيف حالياً</p>
        <p class="text-sm yd-text-muted">جرب اختيار "الكل" أو مادة أخرى، أو أضف ملفات جديدة من صفحة الإدارة.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.slice(0, 36).map(createFileCardHtml).join("");
}

/* ---------------------------------------------------------------------
   Latest Added Files Section
   --------------------------------------------------------------------- */
let latestVisibleCount = 9;

function renderLatestFiles() {
  const grid = document.getElementById("latest-files-grid");
  const toggleBtn = document.getElementById("toggle-all-files-btn");
  if (!grid) return;

  const visible = allFiles.slice(0, latestVisibleCount);
  grid.innerHTML = visible.map(createFileCardHtml).join("");

  if (toggleBtn) {
    if (latestVisibleCount < allFiles.length) {
      const remaining = allFiles.length - latestVisibleCount;
      const step = Math.min(18, remaining);
      toggleBtn.classList.remove("hidden");
      toggleBtn.textContent = `عرض المزيد من الملفات (+${step} من أصل ${remaining} متبقي)`;
      toggleBtn.onclick = () => {
        latestVisibleCount += 18;
        renderLatestFiles();
      };
    } else if (allFiles.length > 9) {
      toggleBtn.classList.remove("hidden");
      toggleBtn.textContent = "عرض أحدث 9 ملفات فقط";
      toggleBtn.onclick = () => {
        latestVisibleCount = 9;
        renderLatestFiles();
      };
    } else {
      toggleBtn.classList.add("hidden");
    }
  }
}

/* ---------------------------------------------------------------------
   BAC 2027 News Feed (أخبار البكالوريا 2027)
   --------------------------------------------------------------------- */
let syncedNews = [];

async function loadSyncedNews() {
  try {
    const resp = await fetch("./news.json", { cache: "no-store" });
    if (!resp.ok) return;
    const data = await resp.json();
    if (Array.isArray(data) && data.length > 0) {
      syncedNews = data;
      renderNewsSection();
    }
  } catch (e) {}
}

function renderNewsSection() {
  const tabsEl = document.getElementById("news-filter-tabs");
  const gridEl = document.getElementById("news-grid");
  if (!tabsEl || !gridEl) return;

  const baseNews = typeof BAC_NEWS_2027 !== "undefined" ? BAC_NEWS_2027 : [];
  const seenIds = new Set();
  const combinedNews = [];
  for (const item of [...syncedNews, ...baseNews]) {
    if (!item || seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    combinedNews.push(item);
  }

  const categories = ["الكل", "عاجل", "تسجيلات", "مواعيد الامتحانات", "نصائح وزارية", "أخبار رسمية"];

  tabsEl.innerHTML = categories
    .map((cat) => {
      const isActive = selectedNewsCategory === cat;
      return `
        <button
          type="button"
          data-news-cat="${escapeHtml(cat)}"
          class="yd-tab shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${isActive ? "active" : ""}"
        >
          ${escapeHtml(cat)}
        </button>
      `;
    })
    .join("");

  tabsEl.querySelectorAll("[data-news-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedNewsCategory = btn.getAttribute("data-news-cat");
      renderNewsSection();
    });
  });

  const filtered = combinedNews.filter((item) => {
    if (selectedNewsCategory === "الكل") return true;
    if (selectedNewsCategory === "عاجل") return item.urgent || item.category === "عاجل";
    return item.category === selectedNewsCategory;
  });

  gridEl.innerHTML = filtered
    .map(
      (item) => `
        <article class="yd-surface yd-card-hover rounded-2xl p-5 flex flex-col h-full yd-fade-in">
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${
              item.urgent
                ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                : "yd-accent-soft"
            }">
              ${item.urgent ? "عاجل • " : ""}${escapeHtml(item.category)}
            </span>
            <span class="text-[11px] font-semibold yd-text-muted">${escapeHtml(item.dateLabel)}</span>
          </div>
          <h3 class="text-base font-extrabold leading-relaxed mb-2">${escapeHtml(item.title)}</h3>
          <p class="text-sm yd-text-muted leading-relaxed flex-1">${escapeHtml(item.summary)}</p>
          <div class="mt-4 pt-3 border-t yd-border flex items-center justify-between text-xs">
            <span class="font-bold yd-accent-text">${escapeHtml(item.tag)}</span>
            <span class="yd-text-muted">بكالوريا 2027</span>
          </div>
        </article>
      `
    )
    .join("");
}

/* ---------------------------------------------------------------------
   Top Students' Success Stories (تجارب المتفوقين)
   --------------------------------------------------------------------- */
function renderTopStudents() {
  const gridEl = document.getElementById("stories-grid");
  if (!gridEl || typeof TOP_STUDENTS === "undefined") return;

  gridEl.innerHTML = TOP_STUDENTS.map(
    (student, idx) => `
      <article class="yd-surface rounded-2xl p-5 flex flex-col h-full yd-fade-in">
        <div class="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 class="text-base font-extrabold">${escapeHtml(student.name)}</h3>
            <div class="text-xs yd-text-muted mt-0.5">${escapeHtml(student.stream)} • ${escapeHtml(student.wilaya)} (${escapeHtml(student.year)})</div>
          </div>
          <div class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 text-sm font-black tabular-nums shrink-0" dir="ltr">
            ${escapeHtml(student.score)}
          </div>
        </div>

        <blockquote class="text-sm yd-text-secondary leading-relaxed mb-4 flex-1 border-r-2 border-blue-600 dark:border-sky-400 pr-3">
          "${escapeHtml(student.quote)}"
        </blockquote>

        <details class="group yd-surface-alt rounded-xl p-3">
          <summary class="text-xs font-extrabold yd-accent-text cursor-pointer list-none flex items-center justify-between">
            <span>أهم عادات المراجعة والنصائح</span>
            <svg class="w-4 h-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </summary>
          <ul class="mt-2.5 space-y-1.5 text-xs yd-text-secondary list-disc pr-4 leading-relaxed">
            ${student.habits.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </details>
      </article>
    `
  ).join("");
}

/* ---------------------------------------------------------------------
   Streamlined Resource Catalog Grouped by Stream (الموارد حسب شعبتك)
   --------------------------------------------------------------------- */
let catalogStreamFilter = "all";
let catalogGroupFilter = "lessons";
let catalogInitialized = false;

function setupCatalogSection() {
  const selectEl = document.getElementById("catalog-stream-select");
  if (!selectEl) return;

  if (!catalogInitialized) {
    selectEl.innerHTML =
      `<option value="all">جميع الشعب</option>` +
      BAC_STREAMS.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");

    selectEl.addEventListener("change", () => {
      catalogStreamFilter = selectEl.value;
      renderCatalogPreview();
    });

    document.querySelectorAll("[data-catalog-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogGroupFilter = btn.getAttribute("data-catalog-group");
        renderCatalogPreview();
      });
    });

    catalogInitialized = true;
  }

  renderCatalogPreview();
}

function renderCatalogPreview() {
  const grid = document.getElementById("catalog-preview-grid");
  if (!grid) return;

  const streamMatches = (f) =>
    catalogStreamFilter === "all" || f.stream === catalogStreamFilter || f.stream === "all";

  const scoped = allFiles.filter(streamMatches);
  const lessonsFiles = scoped.filter(
    (f) => f.category === "ملخصات الدروس" || f.category === "سلاسل تمارين بالحل"
  );
  const examsFiles = scoped.filter(
    (f) => f.category === "مواضيع البكالوريا" || f.category === "فروض واختبارات"
  );
  const plansFiles = allFiles.filter((f) => f.category === "خطط وتحديات");

  const lessonsCountEl = document.getElementById("cat-count-lessons");
  const examsCountEl = document.getElementById("cat-count-exams");
  const plansCountEl = document.getElementById("cat-count-plans");

  if (lessonsCountEl) lessonsCountEl.textContent = String(lessonsFiles.length);
  if (examsCountEl) examsCountEl.textContent = String(examsFiles.length);
  if (plansCountEl) plansCountEl.textContent = String(plansFiles.length);

  document.querySelectorAll("[data-catalog-group]").forEach((btn) => {
    const active = btn.getAttribute("data-catalog-group") === catalogGroupFilter;
    btn.classList.toggle("ring-2", active);
    btn.classList.toggle("ring-blue-600", active);
    btn.classList.toggle("dark:ring-sky-400", active);
  });

  const activeList = catalogGroupFilter === "exams" ? examsFiles : lessonsFiles;

  if (activeList.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full yd-surface-alt rounded-2xl p-6 text-center text-sm yd-text-muted">
        لا توجد ملفات مطابقة لهذا التصنيف في الشعبة المختارة حالياً.
      </div>
    `;
    return;
  }

  grid.innerHTML = activeList.slice(0, 6).map(createFileCardHtml).join("");
}

/* Wire prominent Instant Search bar above stream selector */
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("catalog-search-input");
  const clearBtn = document.getElementById("catalog-clear-search");
  const wrap = document.getElementById("catalog-instant-results");
  const countEl = document.getElementById("catalog-instant-count");
  const gridEl = document.getElementById("catalog-instant-grid");
  if (!input || !wrap || !gridEl) return;

  const runInstantSearch = () => {
    const q = input.value.trim().toLowerCase();
    clearBtn?.classList.toggle("hidden", !q);
    if (!q) {
      wrap.classList.add("hidden");
      gridEl.innerHTML = "";
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matches = allFiles.filter((file) => {
      const hay = [file.title, file.subject, file.streamLabel, file.stream, file.category, file.year]
        .join(" ")
        .toLowerCase();
      return terms.every((t) => hay.includes(t === "باك" ? "بكالوريا" : t));
    });

    wrap.classList.remove("hidden");
    if (countEl) {
      countEl.textContent = matches.length > 0
        ? matches.length > 24
          ? `تم العثور على ${matches.length} ملف (يُعرض أول 24)`
          : `تم العثور على ${matches.length} ملف مطابق`
        : "لا توجد ملفات مطابقة لهذا البحث";
    }

    gridEl.innerHTML = matches.length > 0
      ? matches.slice(0, 24).map(createFileCardHtml).join("")
      : `<div class="col-span-full text-center text-sm yd-text-muted py-4">جرّب كلمات أخرى مثل: دوال، فلسفة، فيزياء، باك 2023.</div>`;
  };

  input.addEventListener("input", runInstantSearch);
  clearBtn?.addEventListener("click", () => {
    input.value = "";
    runInstantSearch();
    input.focus();
  });
});
