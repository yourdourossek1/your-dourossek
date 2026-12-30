/* =====================================================================
   Your Dourosek — Shared Configuration, Theme, Navbar, Footer & Helpers
   ===================================================================== */

/**
 * موعد بكالوريا 2027 (Target Date for the Live Countdown Timer)
 * يمكنك تعديل التاريخ أدناه بسهولة فور إعلان الوزارة عن الموعد الرسمي
 */
const BAC_TARGET_DATE = "2027-06-15T08:00:00+01:00";

/**
 * رابط مجتمع التلغرام الرسمي (Telegram Community URL)
 * استبدل الرابط أدناه برابط قناتك أو مجموعتك الحقيقية ليتم تحديثه في كامل الموقع تلقائياً
 */
const TELEGRAM_COMMUNITY_URL = "https://t.me/your_dourosek_bac";

const RESOURCE_CATEGORIES = [
  "الكل",
  "ملخصات الدروس",
  "سلاسل تمارين بالحل",
  "مواضيع البكالوريا",
  "فروض واختبارات",
];

const ALL_ADMIN_CATEGORIES = [
  "ملخصات الدروس",
  "سلاسل تمارين بالحل",
  "مواضيع البكالوريا",
  "فروض واختبارات",
  "أدلة وتوجيه جامعي",
  "خطط وتحديات",
];

/**
 * جميع الشعب الست للبكالوريا الجزائرية مع موادها ومعاملاتها الرسمية
 * (وزارة التربية الوطنية / الديوان الوطني للامتحانات والمسابقات)
 */
const BAC_STREAMS = [
  {
    id: "sciences",
    name: "علوم تجريبية",
    shortDesc: "علوم طبيعية، فيزياء، رياضيات ومواد أساسية",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"/></svg>`,
    accentLight: "bg-blue-50 text-blue-700 border-blue-100",
    accentDark: "dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/20",
    subjects: [
      "علوم طبيعية",
      "فيزياء",
      "رياضيات",
      "لغة عربية",
      "فرنسية",
      "إنجليزية",
      "تاريخ وجغرافيا",
      "علوم إسلامية",
      "فلسفة",
    ],
    coefficients: [
      { name: "علوم الطبيعة والحياة", coeff: 6 },
      { name: "العلوم الفيزيائية", coeff: 5 },
      { name: "الرياضيات", coeff: 5 },
      { name: "اللغة العربية وآدابها", coeff: 3 },
      { name: "اللغة الفرنسية", coeff: 2 },
      { name: "اللغة الإنجليزية", coeff: 2 },
      { name: "التاريخ والجغرافيا", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
      { name: "الفلسفة", coeff: 2 },
    ],
  },
  {
    id: "math",
    name: "رياضيات",
    shortDesc: "تركيز معمق على الرياضيات والعلوم الفيزيائية",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.745 3A23.933 23.933 0 0 0 3 12c0 3.183.62 6.22 1.745 9M19.5 3c.967 2.78 1.5 5.817 1.5 9s-.533 6.22-1.5 9M8.25 8.885l1.444-.89a.75.75 0 0 1 1.105.402l2.402 7.206a.75.75 0 0 0 1.104.401l1.445-.889m-8.25.75.213.09a1.687 1.687 0 0 0 2.062-.617l4.45-6.676a1.688 1.688 0 0 1 2.062-.618l.213.09"/></svg>`,
    accentLight: "bg-indigo-50 text-indigo-700 border-indigo-100",
    accentDark: "dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/20",
    subjects: [
      "رياضيات",
      "فيزياء",
      "علوم طبيعية",
      "لغة عربية",
      "فرنسية",
      "إنجليزية",
      "تاريخ وجغرافيا",
      "علوم إسلامية",
      "فلسفة",
    ],
    coefficients: [
      { name: "الرياضيات", coeff: 7 },
      { name: "العلوم الفيزيائية", coeff: 6 },
      { name: "اللغة العربية وآدابها", coeff: 3 },
      { name: "علوم الطبيعة والحياة", coeff: 2 },
      { name: "اللغة الفرنسية", coeff: 2 },
      { name: "اللغة الإنجليزية", coeff: 2 },
      { name: "التاريخ والجغرافيا", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
      { name: "الفلسفة", coeff: 2 },
    ],
  },
  {
    id: "tech",
    name: "تقني رياضي",
    shortDesc: "ميكانيك، مدنية، كهربائية، طرائق مع الرياضيات والفيزياء",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z"/></svg>`,
    accentLight: "bg-cyan-50 text-cyan-700 border-cyan-100",
    accentDark: "dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/20",
    subjects: [
      "رياضيات",
      "فيزياء",
      "هندسة ميكانيكية",
      "هندسة مدنية",
      "هندسة كهربائية",
      "هندسة الطرائق",
      "لغة عربية",
      "فرنسية",
      "إنجليزية",
      "تاريخ وجغرافيا",
      "علوم إسلامية",
      "فلسفة",
    ],
    coefficients: [
      { name: "التكنولوجيا (مادة التخصص الهندسي)", coeff: 6 },
      { name: "الرياضيات", coeff: 6 },
      { name: "العلوم الفيزيائية", coeff: 6 },
      { name: "اللغة العربية وآدابها", coeff: 3 },
      { name: "اللغة الفرنسية", coeff: 2 },
      { name: "اللغة الإنجليزية", coeff: 2 },
      { name: "التاريخ والجغرافيا", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
      { name: "الفلسفة", coeff: 2 },
    ],
  },
  {
    id: "gestion",
    name: "تسيير واقتصاد",
    shortDesc: "تسيير محاسبي ومالي، اقتصاد ومناجمنت، قانون ورياضيات",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
    accentLight: "bg-emerald-50 text-emerald-700 border-emerald-100",
    accentDark: "dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/20",
    subjects: [
      "تسيير محاسبي ومالي",
      "اقتصاد ومناجمنت",
      "قانون",
      "رياضيات",
      "تاريخ وجغرافيا",
      "لغة عربية",
      "فرنسية",
      "إنجليزية",
      "علوم إسلامية",
      "فلسفة",
    ],
    coefficients: [
      { name: "التسيير المحاسبي والمالي", coeff: 6 },
      { name: "الاقتصاد والمناجمنت", coeff: 5 },
      { name: "الرياضيات", coeff: 5 },
      { name: "التاريخ والجغرافيا", coeff: 4 },
      { name: "اللغة العربية وآدابها", coeff: 3 },
      { name: "القانون", coeff: 2 },
      { name: "اللغة الفرنسية", coeff: 2 },
      { name: "اللغة الإنجليزية", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
      { name: "الفلسفة", coeff: 2 },
    ],
  },
  {
    id: "letters",
    name: "آداب وفلسفة",
    shortDesc: "اللغة العربية، الفلسفة، التاريخ والجغرافيا واللغات",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>`,
    accentLight: "bg-amber-50 text-amber-700 border-amber-100",
    accentDark: "dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/20",
    subjects: [
      "لغة عربية",
      "فلسفة",
      "تاريخ وجغرافيا",
      "فرنسية",
      "إنجليزية",
      "رياضيات",
      "علوم إسلامية",
    ],
    coefficients: [
      { name: "اللغة العربية وآدابها", coeff: 6 },
      { name: "الفلسفة", coeff: 6 },
      { name: "التاريخ والجغرافيا", coeff: 4 },
      { name: "اللغة الفرنسية", coeff: 3 },
      { name: "اللغة الإنجليزية", coeff: 3 },
      { name: "الرياضيات", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
    ],
  },
  {
    id: "languages",
    name: "لغات أجنبية",
    shortDesc: "عربية، فرنسية، إنجليزية ولغة ثالثة (إسبانية/ألمانية/إيطالية)",
    icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802"/></svg>`,
    accentLight: "bg-rose-50 text-rose-700 border-rose-100",
    accentDark: "dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/20",
    subjects: [
      "لغة عربية",
      "فرنسية",
      "إنجليزية",
      "لغة إسبانية",
      "لغة ألمانية",
      "لغة إيطالية",
      "تاريخ وجغرافيا",
      "فلسفة",
      "رياضيات",
      "علوم إسلامية",
    ],
    coefficients: [
      { name: "اللغة العربية وآدابها", coeff: 5 },
      { name: "اللغة الفرنسية", coeff: 5 },
      { name: "اللغة الإنجليزية", coeff: 5 },
      { name: "اللغة الأجنبية الثالثة (إسبانية / ألمانية / إيطالية)", coeff: 4 },
      { name: "التاريخ والجغرافيا", coeff: 2 },
      { name: "الرياضيات", coeff: 2 },
      { name: "العلوم الإسلامية", coeff: 2 },
      { name: "الفلسفة", coeff: 2 },
    ],
  },
];

/* ---------------------------------------------------------------------
   Theme System (Light White / Dark Blue) persisted in localStorage
   --------------------------------------------------------------------- */
const THEME_KEY = "yd_theme";

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {}
  return "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch (e) {}
  updateThemeButtons(isDark);
}

function toggleTheme() {
  const currentlyDark = document.documentElement.classList.contains("dark");
  applyTheme(currentlyDark ? "light" : "dark");
}

function updateThemeButtons(isDark) {
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const icon = btn.querySelector("[data-theme-icon]");
    const label = btn.querySelector("[data-theme-label]");
    if (icon) {
      icon.innerHTML = isDark
        ? `<svg class="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>`
        : `<svg class="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>`;
    }
    if (label) {
      label.textContent = isDark ? "الوضع النهاري" : "الأزرق الداكن";
    }
    btn.setAttribute("aria-label", isDark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الأزرق الداكن");
  });
}

/* ---------------------------------------------------------------------
   Shared Navbar & Footer Renderer
   --------------------------------------------------------------------- */
function renderSharedLayout(activePage) {
  const navHost = document.getElementById("site-navbar");
  const footerHost = document.getElementById("site-footer");

  document.body.classList.add("has-bottom-nav");

  const linkClass = (page) => {
    const isActive = activePage === page;
    return isActive
      ? "px-3 py-2 rounded-lg text-sm font-bold whitespace-nowrap yd-accent-soft"
      : "px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap yd-text-secondary hover:text-blue-700 dark:hover:text-sky-300 transition-colors";
  };

  if (navHost) {
    navHost.innerHTML = `
      <header class="yd-navbar sticky top-0 z-40">
        <div class="max-w-6xl mx-auto px-4 sm:px-6">
          <div class="flex items-center justify-between h-16 gap-3">
            <!-- Brand Logo -->
            <a href="./index.html" class="flex items-center gap-2.5 shrink-0 group">
              <div class="w-9 h-9 rounded-xl yd-accent-bg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              </div>
              <div class="leading-tight">
                <div class="font-extrabold text-base sm:text-lg tracking-tight" dir="ltr">Your Dourosek</div>
                <div class="text-[11px] yd-text-muted hidden sm:block">منصة ديور دروسك — بكالوريا 2027</div>
              </div>
            </a>

            <!-- Desktop Navigation -->
            <nav class="hidden lg:flex items-center gap-1" aria-label="التنقل الرئيسي">
              <a href="./index.html" class="${linkClass("home")}">الرئيسية</a>
              <a href="./index.html#catalog-section" class="${linkClass("resources")}">مصادر</a>
              <button type="button" data-open-bookmarks class="px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap yd-text-secondary hover:text-blue-700 dark:hover:text-sky-300 transition-colors inline-flex items-center gap-1.5 cursor-pointer">
                <span>محفوظاتي</span>
                <span data-bookmark-count class="hidden px-1.5 py-0.5 rounded-full text-[10px] font-extrabold yd-accent-bg leading-none">0</span>
              </button>
              <a href="./index.html#stories-section" class="${linkClass("stories")}">تجارب</a>
              <a href="./orientation.html" class="${linkClass("orientation")}">الجامعة والتوجيه</a>
              <a href="./plans.html" class="${linkClass("plans")}">خطط وتحديات</a>
              <a href="./calculator.html" class="${linkClass("calculator")}">حاسبة المعدل</a>
            </nav>

            <!-- Theme Toggle & More Button (Desktop) -->
            <div class="flex items-center gap-2 shrink-0">
              <button
                type="button"
                data-theme-toggle
                class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold yd-surface hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
              >
                <span data-theme-icon></span>
                <span data-theme-label class="hidden sm:inline">الأزرق الداكن</span>
              </button>

              <button
                type="button"
                data-open-more
                class="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold yd-surface hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
                aria-label="المزيد"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
                <span>المزيد</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="mt-16 border-t yd-border yd-surface">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div class="font-extrabold text-xl" dir="ltr">Your Dourosek</div>
              <p class="text-sm yd-text-muted mt-1 max-w-md">
                منصة ديور دروسك الشاملة لملخصات ومواضيع البكالوريا — موارد مجانية منظمة لجميع الشعب الست لدورة 2027 مع التوجيه الجامعي، الخطط والتحديات.
              </p>
            </div>

            <!-- روابط مواقع التواصل الاجتماعي — استبدل الروابط بروابط حساباتك لاحقاً -->
            <div class="flex flex-wrap items-center gap-2.5">
              <!-- TELEGRAM_URL: مرتبط بثابت TELEGRAM_COMMUNITY_URL أعلى هذا الملف -->
              <a
                href="${TELEGRAM_COMMUNITY_URL}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-sm"
                aria-label="قناة Telegram"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                <span>Telegram</span>
              </a>

              <!-- INSTAGRAM_URL: ضع رابط حساب إنستغرام مكان علامة # -->
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors"
                aria-label="حساب Instagram"
              >
                <svg class="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                <span>Instagram</span>
              </a>

              <!-- TIKTOK_URL: ضع رابط حساب تيك توك مكان علامة # -->
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors"
                aria-label="حساب TikTok"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t yd-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs yd-text-muted">
            <p>© 2027 <span dir="ltr" class="font-bold">Your Dourosek</span> — جميع الحقوق محفوظة لخدمة تلاميذ البكالوريا بالجزائر.</p>
            <div class="flex flex-wrap items-center justify-center gap-4">
              <a href="./index.html#catalog-section" class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors">الموارد</a>
              <a href="./orientation.html" class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors">الجامعة والتوجيه الجامعي</a>
              <a href="./plans.html" class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors">الخطط والتحديات</a>
              <a href="./calculator.html" class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors">حاسبة المعدل</a>
              <button type="button" data-open-contact class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors cursor-pointer">اتصل بنا</button>
              <a href="./admin.html" class="hover:text-blue-700 dark:hover:text-sky-300 transition-colors">إضافة ملف (Admin)</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // Inject Fixed Bottom Tab Bar (Mobile-first) + More / Contact / Bookmarks / Share Drawers once
  if (!document.getElementById("yd-bottom-nav")) {
    const tabActive = (page) => (activePage === page ? "active" : "");

    const shell = document.createElement("div");
    shell.innerHTML = `
      <!-- Fixed Bottom Tab Bar (Mobile & Tablet) -->
      <nav id="yd-bottom-nav" class="yd-bottom-nav lg:hidden" aria-label="التنقل السفلي">
        <div class="grid grid-cols-5 max-w-lg mx-auto">
          <a href="./index.html" class="yd-bottom-tab ${tabActive("home")}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>
            <span>الرئيسية</span>
          </a>

          <a href="./index.html#catalog-section" class="yd-bottom-tab ${tabActive("resources")}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>
            <span>مصادر</span>
          </a>

          <button type="button" data-open-bookmarks class="yd-bottom-tab relative" aria-label="محفوظاتي">
            <span class="relative inline-flex">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>
              <span data-bookmark-count class="hidden absolute -top-1.5 -left-2.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-extrabold yd-accent-bg flex items-center justify-center leading-none">0</span>
            </span>
            <span>محفوظاتي</span>
          </button>

          <a href="./index.html#stories-section" class="yd-bottom-tab ${tabActive("stories")}">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>
            <span>تجارب</span>
          </a>

          <button type="button" data-open-more class="yd-bottom-tab" aria-label="فتح قائمة المزيد">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
            <span>المزيد</span>
          </button>
        </div>
      </nav>

      <!-- Shared Backdrop -->
      <div id="yd-drawer-backdrop" class="yd-drawer-backdrop"></div>

      <!-- More Drawer Panel -->
      <aside id="yd-more-drawer" class="yd-drawer-panel p-5" aria-label="قائمة المزيد" aria-hidden="true">
        <div class="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto mb-4 md:hidden"></div>
        <div class="flex items-center justify-between mb-4 pb-3 border-b yd-border">
          <h3 class="text-lg font-extrabold">المزيد من الأقسام</h3>
          <button type="button" data-close-drawers class="w-8 h-8 rounded-xl yd-surface-alt flex items-center justify-center cursor-pointer" aria-label="إغلاق">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="grid grid-cols-1 gap-2">
          <a href="./index.html#catalog-section" data-close-drawers class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm">
            <span>الموارد والدروس (جميع الشعب)</span>
            <span class="yd-accent-text">←</span>
          </a>
          <a href="./orientation.html" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm">
            <span>الجامعة والتوجيه الجامعي</span>
            <span class="yd-accent-text">←</span>
          </a>
          <a href="./plans.html" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm">
            <span>الخطط والتحديات</span>
            <span class="yd-accent-text">←</span>
          </a>
          <a href="./calculator.html" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm">
            <span>حاسبة معدل البكالوريا الرسمية</span>
            <span class="yd-accent-text">←</span>
          </a>
          <a href="./admin.html" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm">
            <span>إضافة ملف جديد (Admin JSON)</span>
            <span class="yd-accent-text">←</span>
          </a>
          <button type="button" data-open-contact class="w-full flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt hover:border-blue-600 dark:hover:border-sky-400 transition-colors font-bold text-sm cursor-pointer">
            <span>اتصل بنا والدعم</span>
            <span class="yd-accent-text">←</span>
          </button>
          <a href="${TELEGRAM_COMMUNITY_URL}" target="_blank" rel="noopener noreferrer" class="mt-2 flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-sky-500 text-white hover:bg-sky-600 transition-colors font-extrabold text-sm shadow-sm">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            <span>انضم لمجتمع Telegram</span>
          </a>
        </div>
      </aside>

      <!-- Contact Modal Panel (اتصل بنا) -->
      <aside id="yd-contact-drawer" class="yd-drawer-panel p-5" aria-label="اتصل بنا" aria-hidden="true">
        <div class="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto mb-4 md:hidden"></div>
        <div class="flex items-center justify-between mb-4 pb-3 border-b yd-border">
          <h3 class="text-lg font-extrabold">اتصل بنا — منصة ديور دروسك</h3>
          <button type="button" data-close-drawers class="w-8 h-8 rounded-xl yd-surface-alt flex items-center justify-center cursor-pointer" aria-label="إغلاق">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <p class="text-sm yd-text-muted leading-relaxed mb-4">
          لإرسال ملخصات، اقتراح تعديل، أو التواصل مع فريق المنصة:
        </p>

        <div class="space-y-2.5 text-sm">
          <a href="${TELEGRAM_COMMUNITY_URL}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3.5 rounded-2xl bg-sky-500 text-white font-bold hover:bg-sky-600 transition-colors">
            <span>قناة ومجموعة Telegram</span>
            <span dir="ltr">@your_dourosek_bac</span>
          </a>
          <!-- CONTACT_EMAIL: ضع بريدك الإلكتروني الحقيقي مكان contact@yourdourosek.dz -->
          <a href="mailto:contact@yourdourosek.dz" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt font-bold hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <span>البريد الإلكتروني</span>
            <span dir="ltr" class="yd-accent-text text-xs">contact@yourdourosek.dz</span>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt font-bold hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <span>Instagram</span>
            <span class="text-xs yd-text-muted">قريباً / عدّل الرابط</span>
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-3.5 rounded-2xl yd-surface-alt font-bold hover:border-blue-600 dark:hover:border-sky-400 transition-colors">
            <span>TikTok</span>
            <span class="text-xs yd-text-muted">قريباً / عدّل الرابط</span>
          </a>
        </div>
      </aside>

      <!-- Bookmarks Drawer Panel (محفوظاتي) -->
      <aside id="yd-bookmarks-drawer" class="yd-drawer-panel p-5" aria-label="محفوظاتي" aria-hidden="true">
        <div class="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto mb-4 md:hidden"></div>
        <div class="flex items-center justify-between mb-4 pb-3 border-b yd-border">
          <div>
            <h3 class="text-lg font-extrabold">محفوظاتي</h3>
            <p class="text-xs yd-text-muted mt-0.5">الملفات والملخصات المحفوظة على جهازك</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="yd-clear-bookmarks-btn" class="hidden px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 cursor-pointer">
              مسح الكل
            </button>
            <button type="button" data-close-drawers class="w-8 h-8 rounded-xl yd-surface-alt flex items-center justify-center cursor-pointer" aria-label="إغلاق">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div id="yd-bookmarks-list" class="space-y-2.5 max-h-[55vh] overflow-y-auto"></div>
      </aside>

      <!-- Quick Share Fallback Modal (مشاركة سريعة) -->
      <aside id="yd-share-drawer" class="yd-drawer-panel p-5" aria-label="مشاركة سريعة" aria-hidden="true">
        <div class="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mx-auto mb-4 md:hidden"></div>
        <div class="flex items-center justify-between mb-4 pb-3 border-b yd-border">
          <h3 class="text-lg font-extrabold">مشاركة سريعة</h3>
          <button type="button" data-close-drawers class="w-8 h-8 rounded-xl yd-surface-alt flex items-center justify-center cursor-pointer" aria-label="إغلاق">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <p id="yd-share-title" class="text-sm font-bold mb-4 leading-relaxed"></p>
        <div class="grid grid-cols-2 gap-2.5 text-sm">
          <a id="yd-share-tg" href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 p-3 rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300 font-bold border border-sky-200 dark:border-sky-500/30">
            <span>Telegram</span>
          </a>
          <a id="yd-share-wa" href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-500/30">
            <span>WhatsApp</span>
          </a>
          <a id="yd-share-fb" href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 p-3 rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-500/30">
            <span>Facebook</span>
          </a>
          <button type="button" id="yd-share-copy" class="flex items-center justify-center gap-2 p-3 rounded-xl yd-surface-alt font-bold border yd-border cursor-pointer hover:border-blue-600 dark:hover:border-sky-400">
            <span>نسخ الرابط</span>
          </button>
        </div>
      </aside>
    `;
    document.body.appendChild(shell);

    const backdrop = document.getElementById("yd-drawer-backdrop");
    const moreDrawer = document.getElementById("yd-more-drawer");
    const contactDrawer = document.getElementById("yd-contact-drawer");
    const bookmarksDrawer = document.getElementById("yd-bookmarks-drawer");
    const shareDrawer = document.getElementById("yd-share-drawer");

    const closeAll = () => {
      backdrop.classList.remove("open");
      [moreDrawer, contactDrawer, bookmarksDrawer, shareDrawer].forEach((d) => {
        if (d) {
          d.classList.remove("open");
          d.setAttribute("aria-hidden", "true");
        }
      });
    };

    const openDrawer = (el) => {
      closeAll();
      backdrop.classList.add("open");
      el.classList.add("open");
      el.setAttribute("aria-hidden", "false");
    };

    window.__ydOpenShareDrawer = (title, url) => {
      const encodedUrl = encodeURIComponent(url);
      const encodedText = encodeURIComponent(title);
      document.getElementById("yd-share-title").textContent = title;
      document.getElementById("yd-share-tg").href = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
      document.getElementById("yd-share-wa").href = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
      document.getElementById("yd-share-fb").href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
      const copyBtn = document.getElementById("yd-share-copy");
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(url);
          showToast("تم نسخ الرابط بنجاح");
        } catch (e) {
          const temp = document.createElement("textarea");
          temp.value = url;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
          showToast("تم نسخ الرابط بنجاح");
        }
        closeAll();
      };
      openDrawer(shareDrawer);
    };

    backdrop.addEventListener("click", closeAll);
    document.querySelectorAll("[data-open-more]").forEach((btn) =>
      btn.addEventListener("click", () => openDrawer(moreDrawer))
    );
    document.querySelectorAll("[data-open-contact]").forEach((btn) =>
      btn.addEventListener("click", () => openDrawer(contactDrawer))
    );
    document.querySelectorAll("[data-open-bookmarks]").forEach((btn) =>
      btn.addEventListener("click", () => {
        renderBookmarksDrawerList();
        openDrawer(bookmarksDrawer);
      })
    );
    document.getElementById("yd-clear-bookmarks-btn")?.addEventListener("click", () => {
      saveBookmarks([]);
      updateBookmarkUIState();
      renderBookmarksDrawerList();
      showToast("تم مسح قائمة المحفوظات");
    });
    document.querySelectorAll("[data-close-drawers]").forEach((btn) =>
      btn.addEventListener("click", closeAll)
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });

    // Global delegated clicks for Bookmark & Quick Share buttons on any card
    document.addEventListener("click", (e) => {
      const bmBtn = e.target.closest("[data-bookmark-toggle]");
      if (bmBtn) {
        e.preventDefault();
        e.stopPropagation();
        try {
          const payload = JSON.parse(decodeURIComponent(bmBtn.getAttribute("data-bookmark-payload")));
          const added = toggleBookmark(payload);
          showToast(added ? "تمت الإضافة إلى محفوظاتي" : "تمت الإزالة من محفوظاتي");
        } catch (err) {}
        return;
      }

      const shBtn = e.target.closest("[data-share-trigger]");
      if (shBtn) {
        e.preventDefault();
        e.stopPropagation();
        const title = shBtn.getAttribute("data-share-title") || "Your Dourosek";
        const rawUrl = shBtn.getAttribute("data-share-url") || window.location.href;
        const fullUrl = new URL(rawUrl, window.location.href).href;
        quickShare(title, fullUrl);
      }
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });

  updateThemeButtons(document.documentElement.classList.contains("dark"));
  updateBookmarkUIState();
}

/* ---------------------------------------------------------------------
   Data & UI Utility Helpers
   --------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getStreamById(id) {
  return BAC_STREAMS.find((s) => s.id === id) || null;
}

function getCategoryBadgeClass(category) {
  switch (category) {
    case "ملخصات الدروس":
      return "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300";
    case "سلاسل تمارين بالحل":
      return "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
    case "مواضيع البكالوريا":
      return "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";
    case "فروض واختبارات":
      return "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300";
    case "أدلة وتوجيه جامعي":
      return "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300";
    case "خطط وتحديات":
      return "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300";
    default:
      return "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200";
  }
}

async function fetchDatabase() {
  const response = await fetch("./data.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

const BOOKMARKS_KEY = "yd_bookmarks";

function getBookmarks() {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveBookmarks(list) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(list));
  } catch (e) {}
}

function isBookmarked(id) {
  return getBookmarks().some((item) => String(item.id) === String(id));
}

function toggleBookmark(file) {
  const list = getBookmarks();
  const idx = list.findIndex((item) => String(item.id) === String(file.id));
  let added = false;
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.unshift({
      id: file.id,
      title: file.title,
      streamLabel: file.streamLabel || file.stream || "",
      subject: file.subject || "",
      category: file.category || "",
      year: file.year || "2027",
      fileSize: file.fileSize || "PDF",
    });
    added = true;
  }
  saveBookmarks(list);
  updateBookmarkUIState();
  if (document.getElementById("yd-bookmarks-drawer")?.classList.contains("open")) {
    renderBookmarksDrawerList();
  }
  return added;
}

function updateBookmarkUIState() {
  const list = getBookmarks();
  const ids = new Set(list.map((x) => String(x.id)));

  document.querySelectorAll("[data-bookmark-count]").forEach((el) => {
    el.textContent = String(list.length);
    el.classList.toggle("hidden", list.length === 0);
  });

  document.querySelectorAll("[data-bookmark-toggle]").forEach((btn) => {
    const id = btn.getAttribute("data-bookmark-id");
    const active = ids.has(String(id));
    btn.classList.toggle("text-blue-700", active);
    btn.classList.toggle("dark:text-sky-300", active);
    btn.classList.toggle("bg-blue-50", active);
    btn.classList.toggle("dark:bg-sky-500/15", active);
    btn.classList.toggle("border-blue-200", active);
    btn.classList.toggle("dark:border-sky-500/30", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.setAttribute("title", active ? "إزالة من محفوظاتي" : "حفظ في محفوظاتي");
    const svg = btn.querySelector("svg");
    if (svg) svg.setAttribute("fill", active ? "currentColor" : "none");
  });
}

function renderBookmarksDrawerList() {
  const listEl = document.getElementById("yd-bookmarks-list");
  const clearBtn = document.getElementById("yd-clear-bookmarks-btn");
  if (!listEl) return;

  const list = getBookmarks();
  if (clearBtn) clearBtn.classList.toggle("hidden", list.length === 0);

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="yd-surface-alt rounded-2xl p-6 text-center">
        <div class="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-700/60 flex items-center justify-center mx-auto mb-2.5 yd-text-muted">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>
        </div>
        <p class="text-sm font-bold mb-1">قائمة المحفوظات فارغة</p>
        <p class="text-xs yd-text-muted">اضغط على أيقونة الحفظ الموجودة في أي ملف أو ملخص لإضافته هنا.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = list
    .map((file) => {
      const safeId = encodeURIComponent(file.id);
      const payload = encodeURIComponent(JSON.stringify(file));
      return `
        <div class="yd-surface-alt rounded-2xl p-3.5 flex items-start justify-between gap-3">
          <div class="min-w-0 flex-1">
            <a href="./download.html?id=${safeId}" class="block text-sm font-bold leading-snug hover:text-blue-700 dark:hover:text-sky-300 transition-colors mb-1">
              ${escapeHtml(file.title)}
            </a>
            <div class="text-[11px] yd-text-muted">
              ${escapeHtml(file.streamLabel)} • ${escapeHtml(file.subject)} • ${escapeHtml(file.category)}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-share-trigger data-share-title="${escapeHtml(file.title)}" data-share-url="./download.html?id=${safeId}" class="w-8 h-8 rounded-xl yd-surface flex items-center justify-center yd-text-muted hover:text-blue-700 dark:hover:text-sky-300 cursor-pointer" aria-label="مشاركة" title="مشاركة">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"/></svg>
            </button>
            <button type="button" data-bookmark-toggle data-bookmark-id="${escapeHtml(file.id)}" data-bookmark-payload="${payload}" class="w-8 h-8 rounded-xl yd-surface flex items-center justify-center text-rose-600 dark:text-rose-400 cursor-pointer" aria-label="إزالة من محفوظاتي" title="إزالة">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

async function quickShare(title, url) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text: title, url });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  if (typeof window.__ydOpenShareDrawer === "function") {
    window.__ydOpenShareDrawer(title, url);
  }
}

function createFileCardHtml(file) {
  const safeId = encodeURIComponent(file.id);
  const badgeClass = getCategoryBadgeClass(file.category);
  const saved = isBookmarked(file.id);
  const compactPayload = encodeURIComponent(
    JSON.stringify({
      id: file.id,
      title: file.title,
      streamLabel: file.streamLabel || file.stream || "",
      subject: file.subject || "",
      category: file.category || "",
      year: file.year || "2027",
      fileSize: file.fileSize || "PDF",
    })
  );

  return `
    <article class="yd-surface yd-card-hover rounded-2xl p-5 flex flex-col h-full yd-fade-in">
      <div class="flex items-start justify-between gap-2 mb-3">
        <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${badgeClass}">
          ${escapeHtml(file.category)}
        </span>
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="text-xs font-semibold yd-text-muted">دورة ${escapeHtml(file.year)}</span>
          <button
            type="button"
            data-bookmark-toggle
            data-bookmark-id="${escapeHtml(file.id)}"
            data-bookmark-payload="${compactPayload}"
            aria-pressed="${saved}"
            aria-label="حفظ في محفوظاتي"
            title="${saved ? "إزالة من محفوظاتي" : "حفظ في محفوظاتي"}"
            class="w-7 h-7 rounded-lg border yd-border flex items-center justify-center cursor-pointer transition-colors ${
              saved
                ? "text-blue-700 dark:text-sky-300 bg-blue-50 dark:bg-sky-500/15 border-blue-200 dark:border-sky-500/30"
                : "yd-text-muted hover:text-blue-700 dark:hover:text-sky-300"
            }"
          >
            <svg class="w-3.5 h-3.5" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>
          </button>
          <button
            type="button"
            data-share-trigger
            data-share-title="${escapeHtml(file.title)}"
            data-share-url="./download.html?id=${safeId}"
            aria-label="مشاركة سريعة"
            title="مشاركة سريعة"
            class="w-7 h-7 rounded-lg border yd-border flex items-center justify-center yd-text-muted hover:text-blue-700 dark:hover:text-sky-300 cursor-pointer transition-colors"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"/></svg>
          </button>
        </div>
      </div>

      <h3 class="text-base font-bold leading-relaxed mb-3 flex-1">
        ${escapeHtml(file.title)}
      </h3>

      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs yd-text-muted mb-4">
        <span class="inline-flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84"/></svg>
          ${escapeHtml(file.streamLabel || file.stream)}
        </span>
        <span class="inline-flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>
          ${escapeHtml(file.subject)}
        </span>
      </div>

      <div class="pt-3.5 border-t yd-border flex items-center justify-between gap-3">
        <span class="text-xs font-semibold yd-text-muted" dir="ltr">${escapeHtml(file.fileSize || "PDF")}</span>
        <a
          href="./download.html?id=${safeId}"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold yd-accent-bg shadow-sm transition-colors"
        >
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>
          <span>تحميل الملف</span>
        </a>
      </div>
    </article>
  `;
}

function showToast(message) {
  let toast = document.getElementById("yd-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "yd-toast";
    toast.className = "yd-toast px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg yd-accent-bg";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

// Immediately apply theme on script load
applyTheme(getSavedTheme());
