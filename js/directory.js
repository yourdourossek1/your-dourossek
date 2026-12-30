/* Your Dourosek — Vector Card Directory, Stream Selector & Pomodoro Timer */
const STREAM_KEY = "yd_selected_stream";
let activeStreamFilter = "all";
let lastActiveItem = null;

/* Compact Heroicons-style SVG helper */
const I = (d, cls = "w-5 h-5") =>
  `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">${d}</svg>`;

const ICONS = {
  books: I('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
  flask: I('<path d="M9 3h6m-5 0v6l-4.5 8.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7.5 14h9"/>'),
  sigma: I('<path d="M18 5H7l6 7-6 7h11"/>'),
  cog: I('<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.2-6.8-2.1 2.1M7.3 16.7l-2.1 2.1m0-13.6 2.1 2.1m9.4 9.4 2.1 2.1"/>'),
  chart: I('<path d="M4 20h16M7 16v-4m5 4V8m5 8v-6"/>'),
  pen: I('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
  globe: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>'),
  folder: I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'),
  star: I('<path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8L6.7 19.6l1-6L3.3 9.4l6-.9Z"/>'),
  check: I('<path d="m9 12 2 2 4-4"/><circle cx="12" cy="12" r="9"/>'),
  file: I('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'),
  trophy: I('<path d="M8 21h8m-4-4v4m-5-14h10v4a5 5 0 0 1-10 0V7Z"/><path d="M7 9H5a2 2 0 0 0 0 4h2m10-4h2a2 2 0 0 1 0 4h-2"/>'),
  clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  calendar: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
  target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  flame: I('<path d="M12 3c2 3 5 5.5 5 9a5 5 0 0 1-10 0c0-2 .8-3.6 2-5 0 2 1 3 2 3 1-1.5 1.5-4 1-7Z"/>'),
  calc: I('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h2m4 0h2M8 15h2m4 0h2M8 19h8"/>'),
  card: I('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'),
  scale: I('<path d="M12 3v18M5 21h14M4 7h16"/><path d="m6 7-3 6h6ZM18 7l-3 6h6Z"/>'),
  timer: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6"/>'),
  cap: I('<path d="m2 10 10-5 10 5-10 5Z"/><path d="M6 12v5a6 3 0 0 0 12 0v-5"/>'),
  compass: I('<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 6.5L7 16l2.5-6.5Z"/>'),
  trend: I('<path d="m3 17 6-6 4 4 8-8"/><path d="M17 7h4v4"/>'),
  users: I('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
  heart: I('<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9Z"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4m0-4h.01"/>'),
  mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  share: I('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.3 10.8 7.4-4.6m-7.4 7 7.4 4.6"/>'),
};

const STREAM_CHOICES = [
  { id: "all", label: "جميع الشعب", icon: ICONS.books, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300" },
  { id: "sciences", label: "علوم تجريبية", icon: ICONS.flask, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" },
  { id: "math", label: "رياضيات", icon: ICONS.sigma, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300" },
  { id: "tech", label: "تقني رياضي", icon: ICONS.cog, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300" },
  { id: "gestion", label: "تسيير واقتصاد", icon: ICONS.chart, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
  { id: "letters", label: "آداب وفلسفة", icon: ICONS.pen, tint: "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300" },
  { id: "languages", label: "لغات أجنبية", icon: ICONS.globe, tint: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" },
];

const DIRECTORY_SECTIONS = [
  {
    title: "الدروس والملخصات",
    items: [
      { label: "ملخصات وسلاسل تمارين", icon: ICONS.books, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", action: "filter", cat: ["ملخصات الدروس", "سلاسل تمارين بالحل"] },
      { label: "مراجع وكتب خارجية", icon: ICONS.file, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300", action: "filter", kw: ["كتاب", "مرجع", "سلسلة", "مطبوعة", "كليك"] },
      { label: "حقائب ودرايفات المتفوقين", icon: ICONS.folder, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", action: "filter", kw: ["حقيبة", "درايف", "drive", "شامل"] },
      { label: "قصص وتجارب الناجحين", icon: ICONS.star, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", action: "scroll", target: "#stories-section" },
      { label: "دليل المراجع المعتمدة 2027", icon: ICONS.check, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300", action: "filter", kw: ["مراجع", "ملخص شامل", "كتاب", "2027"] },
    ],
  },
  {
    title: "البكالوريات والمواضيع",
    items: [
      { label: "حوليات وحلول البكالوريا", icon: ICONS.file, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", action: "filter", cat: ["مواضيع البكالوريا"] },
      { label: "نماذج التميز", icon: ICONS.trophy, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", action: "filter", kw: ["التميز", "تميز", "مقترح"] },
      { label: "البكالوريات التجريبية", icon: ICONS.flask, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", action: "filter", kw: ["تجريبي", "تجريبية", "اختبار"] },
      { label: "مواضيع أشبال الأمة", icon: ICONS.star, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300", action: "filter", kw: ["أشبال الأمة", "أشبال"] },
      { label: "سلاسل عقبة بن نافع", icon: ICONS.trophy, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300", action: "filter", kw: ["عقبة بن نافع", "عقبة"] },
      { label: "محاكي امتحان البكالوريا", icon: ICONS.clock, tint: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300", action: "filter", cat: ["مواضيع البكالوريا", "فروض واختبارات"] },
    ],
  },
  {
    title: "البرامج والتحديات",
    items: [
      { label: "البرامج الشهرية", icon: ICONS.calendar, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", href: "./plans.html" },
      { label: "خطط التفوق للمواد", icon: ICONS.target, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", href: "./plans.html#study-plans-grid" },
      { label: "تحديات المراجعة", icon: ICONS.flame, tint: "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300", href: "./plans.html" },
    ],
  },
  {
    title: "الأدوات الذكية",
    items: [
      { label: "مؤقت بومودورو", icon: ICONS.timer, tint: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300", badge: "جديد", action: "pomodoro" },
      { label: "حاسبة حقوق تسجيل الأحرار", icon: ICONS.card, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", badge: "جديد", action: "tool", tool: "fees" },
      { label: "حاسبة معدل البكالوريا", icon: ICONS.calc, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", href: "./calculator.html" },
      { label: "حاسبة معدل الفصل الأول", icon: ICONS.chart, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300", badge: "جديد", href: "./calculator.html" },
      { label: "حاسبة المعدل الموزون", icon: ICONS.scale, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300", action: "tool", tool: "weighted" },
      { label: "العد التنازلي للبكالوريا", icon: ICONS.clock, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", action: "scroll", target: "#countdown-grid" },
      { label: "نموذج ورقة الإجابة", icon: ICONS.file, tint: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200", action: "tool", tool: "sheet" },
    ],
  },
  {
    title: "التوجيه الجامعي",
    items: [
      { label: "دليل النظام الجامعي", icon: ICONS.cap, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", href: "./orientation.html?tab=majors" },
      { label: "الدليل الوزاري للتخصصات", icon: ICONS.books, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300", href: "./orientation.html?tab=majors" },
      { label: "اكتشف التخصصات", icon: ICONS.compass, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", href: "./orientation.html?tab=majors" },
      { label: "معدلات القبول 2026", icon: ICONS.trend, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", href: "./orientation.html?tab=thresholds" },
    ],
  },
  {
    title: "عن المنصة",
    items: [
      { label: "شارك معنا", icon: ICONS.users, tint: "bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300", action: "info", info: "share" },
      { label: "قيّم تجربتك", icon: ICONS.star, tint: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300", action: "info", info: "rate" },
      { label: "لوحة شرف المتفوقين", icon: ICONS.trophy, tint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", action: "scroll", target: "#stories-section" },
      { label: "ادعم المنصة", icon: ICONS.heart, tint: "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300", action: "info", info: "support" },
      { label: "معلومات عنا", icon: ICONS.info, tint: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300", action: "info", info: "about" },
      { label: "اتصل بنا", icon: ICONS.mail, tint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300", action: "contact" },
    ],
  },
];

function getSavedStream() {
  try {
    const val = localStorage.getItem(STREAM_KEY);
    if (val && STREAM_CHOICES.some((s) => s.id === val)) return val;
  } catch (e) {}
  return "all";
}

function updateStreamTriggerUI() {
  const found = STREAM_CHOICES.find((s) => s.id === activeStreamFilter) || STREAM_CHOICES[0];
  const label = document.getElementById("stream-trigger-label");
  const icon = document.getElementById("stream-trigger-icon");
  if (label) label.textContent = found.label;
  if (icon) {
    icon.className = `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${found.tint}`;
    icon.innerHTML = found.icon;
  }
}

function renderStreamModalOptions() {
  const container = document.getElementById("stream-modal-options");
  if (!container) return;
  container.innerHTML = STREAM_CHOICES.map((s) => {
    const selected = s.id === activeStreamFilter;
    return `
      <button type="button" data-pick-stream="${s.id}"
        class="flex items-center gap-2.5 p-3 rounded-2xl border text-right font-bold text-sm transition-all cursor-pointer ${
          selected
            ? "border-blue-600 dark:border-sky-400 bg-blue-50 dark:bg-sky-500/15 text-blue-700 dark:text-sky-300"
            : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-sky-400"
        }">
        <span class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.tint}">${s.icon}</span>
        <span class="truncate">${escapeHtml(s.label)}</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll("[data-pick-stream]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStreamFilter = btn.getAttribute("data-pick-stream");
      try { localStorage.setItem(STREAM_KEY, activeStreamFilter); } catch (e) {}
      updateStreamTriggerUI();
      renderStreamModalOptions();
      closeStreamModal();
      if (lastActiveItem) openFilteredViewer(lastActiveItem);
      const chosen = STREAM_CHOICES.find((x) => x.id === activeStreamFilter) || STREAM_CHOICES[0];
      showToast(`تم اختيار: ${chosen.label}`);
    });
  });
}

function openStreamModal() {
  document.getElementById("yd-stream-backdrop")?.classList.add("open");
  const modal = document.getElementById("yd-stream-modal");
  if (modal) { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); }
  document.getElementById("stream-selector-trigger")?.setAttribute("aria-expanded", "true");
}

function closeStreamModal() {
  document.getElementById("yd-stream-backdrop")?.classList.remove("open");
  const modal = document.getElementById("yd-stream-modal");
  if (modal) { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
  document.getElementById("stream-selector-trigger")?.setAttribute("aria-expanded", "false");
}

function openInfoModal(title, htmlBody) {
  const titleEl = document.getElementById("info-modal-title");
  const bodyEl = document.getElementById("info-modal-body");
  const modal = document.getElementById("yd-info-modal");
  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.innerHTML = htmlBody;
  document.getElementById("yd-info-backdrop")?.classList.add("open");
  if (modal) { modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); }
}

function closeInfoModal() {
  stopPomodoro();
  document.getElementById("yd-info-backdrop")?.classList.remove("open");
  const modal = document.getElementById("yd-info-modal");
  if (modal) { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
}

/* ---------------------------------------------------------------------
   Built-in Pomodoro Timer with Web Audio API chime (25 min / 5 min)
   --------------------------------------------------------------------- */
let pomoInterval = null;
let pomoMode = "focus";
let pomoRemaining = 25 * 60;
let pomoRunning = false;

function playPomodoroChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.18;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  } catch (e) {}
}

function stopPomodoro() {
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
  }
  pomoRunning = false;
}

function formatPomo(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function openPomodoroModal() {
  stopPomodoro();
  pomoMode = "focus";
  pomoRemaining = 25 * 60;

  openInfoModal("مؤقت بومودورو للتركيز", `
    <div class="text-center space-y-5">
      <div class="grid grid-cols-2 gap-2">
        <button type="button" id="pomo-tab-focus" class="py-2 rounded-xl text-xs font-extrabold yd-accent-bg cursor-pointer">تركيز (25 د)</button>
        <button type="button" id="pomo-tab-break" class="py-2 rounded-xl text-xs font-bold yd-surface-alt border yd-border cursor-pointer">استراحة (5 د)</button>
      </div>
      <div class="relative w-36 h-36 mx-auto">
        <svg class="w-36 h-36" viewBox="0 0 100 100">
          <circle class="yd-ring-track" cx="50" cy="50" r="42" stroke-width="7" fill="none"></circle>
          <circle id="pomo-ring" class="yd-ring-progress" cx="50" cy="50" r="42" stroke-width="7" stroke-linecap="round" fill="none" stroke-dasharray="263.89" stroke-dashoffset="0"></circle>
        </svg>
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span id="pomo-display" class="text-3xl font-black tabular-nums yd-accent-text" dir="ltr">25:00</span>
          <span id="pomo-status" class="text-[11px] font-bold yd-text-muted mt-0.5">جاهز للبدء</span>
        </div>
      </div>
      <div class="flex items-center justify-center gap-2.5">
        <button type="button" id="pomo-toggle-btn" class="px-7 py-2.5 rounded-xl text-sm font-extrabold yd-accent-bg shadow-sm cursor-pointer">بدء</button>
        <button type="button" id="pomo-reset-btn" class="px-5 py-2.5 rounded-xl text-sm font-bold yd-surface-alt border yd-border cursor-pointer">إعادة</button>
      </div>
    </div>
  `);

  const circumference = 2 * Math.PI * 42;
  const totalForMode = () => (pomoMode === "focus" ? 25 * 60 : 5 * 60);

  const syncUI = () => {
    const disp = document.getElementById("pomo-display");
    const status = document.getElementById("pomo-status");
    const ring = document.getElementById("pomo-ring");
    const toggleBtn = document.getElementById("pomo-toggle-btn");
    const focusTab = document.getElementById("pomo-tab-focus");
    const breakTab = document.getElementById("pomo-tab-break");
    if (!disp) return;
    disp.textContent = formatPomo(pomoRemaining);
    if (status) status.textContent = pomoRunning ? (pomoMode === "focus" ? "جلسة تركيز..." : "وقت الاستراحة...") : "متوقف";
    if (ring) {
      const done = (totalForMode() - pomoRemaining) / totalForMode();
      ring.style.strokeDashoffset = String(done * circumference);
    }
    if (toggleBtn) toggleBtn.textContent = pomoRunning ? "إيقاف مؤقت" : "بدء";
    if (focusTab && breakTab) {
      focusTab.className = pomoMode === "focus" ? "py-2 rounded-xl text-xs font-extrabold yd-accent-bg cursor-pointer" : "py-2 rounded-xl text-xs font-bold yd-surface-alt border yd-border cursor-pointer";
      breakTab.className = pomoMode === "break" ? "py-2 rounded-xl text-xs font-extrabold yd-accent-bg cursor-pointer" : "py-2 rounded-xl text-xs font-bold yd-surface-alt border yd-border cursor-pointer";
    }
  };

  document.getElementById("pomo-tab-focus")?.addEventListener("click", () => {
    stopPomodoro(); pomoMode = "focus"; pomoRemaining = 25 * 60; syncUI();
  });
  document.getElementById("pomo-tab-break")?.addEventListener("click", () => {
    stopPomodoro(); pomoMode = "break"; pomoRemaining = 5 * 60; syncUI();
  });
  document.getElementById("pomo-reset-btn")?.addEventListener("click", () => {
    stopPomodoro(); pomoRemaining = totalForMode(); syncUI();
  });
  document.getElementById("pomo-toggle-btn")?.addEventListener("click", () => {
    if (pomoRunning) {
      stopPomodoro();
      syncUI();
    } else {
      pomoRunning = true;
      syncUI();
      pomoInterval = setInterval(() => {
        pomoRemaining -= 1;
        if (pomoRemaining <= 0) {
          pomoRemaining = 0;
          stopPomodoro();
          playPomodoroChime();
          showToast(pomoMode === "focus" ? "انتهت جلسة التركيز! خذ استراحة قصيرة." : "انتهت الاستراحة! لنعد للمراجعة.");
        }
        syncUI();
      }, 1000);
    }
  });
  syncUI();
}

function openFilteredViewer(item) {
  lastActiveItem = item;
  const viewer = document.getElementById("catalog-viewer-section");
  const titleEl = document.getElementById("catalog-viewer-title");
  const subEl = document.getElementById("catalog-viewer-subtitle");
  const countEl = document.getElementById("catalog-viewer-count");
  const gridEl = document.getElementById("catalog-preview-grid");
  if (!viewer || !gridEl) return;

  const streamObj = STREAM_CHOICES.find((s) => s.id === activeStreamFilter) || STREAM_CHOICES[0];
  const files = typeof allFiles !== "undefined" ? allFiles : [];

  const matched = files.filter((f) => {
    const streamOk = activeStreamFilter === "all" || f.stream === activeStreamFilter || f.stream === "all";
    if (!streamOk) return false;
    if (Array.isArray(item.cat)) return item.cat.includes(f.category);
    if (Array.isArray(item.kw)) {
      const hay = `${f.title} ${f.subject} ${f.category}`.toLowerCase();
      return item.kw.some((k) => hay.includes(k.toLowerCase()));
    }
    return true;
  });

  if (subEl) subEl.textContent = `الشعبة: ${streamObj.label}`;
  if (titleEl) titleEl.textContent = item.label;
  if (countEl) countEl.textContent = matched.length > 36 ? `${matched.length} ملف (أول 36)` : `${matched.length} ملف`;

  gridEl.innerHTML = matched.length
    ? matched.slice(0, 36).map(createFileCardHtml).join("")
    : `<div class="col-span-full yd-surface-alt rounded-2xl p-6 text-center text-sm yd-text-muted">لا توجد ملفات مطابقة لهذا القسم حالياً في الشعبة المختارة. جرّب اختيار "جميع الشعب".</div>`;

  viewer.classList.remove("hidden");
  viewer.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleSmartTool(tool) {
  if (tool === "fees") {
    openInfoModal("حاسبة حقوق تسجيل الأحرار 2027", `
      <div class="space-y-3">
        <label class="flex items-center justify-between gap-2 p-3 rounded-xl yd-surface-alt cursor-pointer">
          <span class="font-bold">هل سبق لك الحصول على شهادة البكالوريا؟</span>
          <input type="checkbox" id="fee-has-bac" class="w-5 h-5 accent-blue-600" />
        </label>
        <div class="p-4 rounded-2xl yd-accent-soft text-center">
          <div class="text-xs font-bold mb-1">حقوق التسجيل التقديرية</div>
          <div id="fee-result" class="text-3xl font-black tabular-nums">3,000 دج</div>
          <div class="text-[11px] opacity-80 mt-1">تقدير مرجعي — تحقق من موقع الديوان الوطني قبل الدفع.</div>
        </div>
      </div>
    `);
    const cb = document.getElementById("fee-has-bac");
    const res = document.getElementById("fee-result");
    cb?.addEventListener("change", () => { res.textContent = cb.checked ? "5,000 دج" : "3,000 دج"; });
  } else if (tool === "weighted") {
    openInfoModal("حاسبة المعدل الموزون (الجامعات والمدارس)", `
      <div class="space-y-3">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold mb-1">معدل البكالوريا</label>
            <input type="number" id="w-bac" min="0" max="20" step="0.01" class="yd-input text-center font-bold" placeholder="15.50" />
          </div>
          <div>
            <label class="block text-xs font-bold mb-1">نقطة المادة الأساسية</label>
            <input type="number" id="w-core" min="0" max="20" step="0.25" class="yd-input text-center font-bold" placeholder="17.00" />
          </div>
        </div>
        <div class="p-4 rounded-2xl yd-accent-soft text-center">
          <div class="text-xs font-bold mb-1">المعدل الموزون (2×بكالوريا + المادة ÷ 3)</div>
          <div id="w-result" class="text-3xl font-black tabular-nums">0.00</div>
        </div>
      </div>
    `);
    const calc = () => {
      const b = Math.min(20, Math.max(0, parseFloat(document.getElementById("w-bac")?.value) || 0));
      const c = Math.min(20, Math.max(0, parseFloat(document.getElementById("w-core")?.value) || 0));
      const r = document.getElementById("w-result");
      if (r) r.textContent = ((b * 2 + c) / 3).toFixed(2);
    };
    document.getElementById("w-bac")?.addEventListener("input", calc);
    document.getElementById("w-core")?.addEventListener("input", calc);
  } else if (tool === "sheet") {
    openInfoModal("نموذج ورقة الإجابة الرسمية", `
      <p>احرص في امتحان البكالوريا على تنظيم ورقة الإجابة وفق الخطوات التالية:</p>
      <ul class="list-disc pr-5 space-y-1.5">
        <li>اكتب الاسم واللقب ورقم التسجيل بخط واضح في الإطار المخصص فقط.</li>
        <li>اختر موضوعاً واحداً فقط (الأول أو الثاني) ولا تدمج إجابات الموضوعين.</li>
        <li>رقّم كل إجابة بدقة وفق تسلسل الأسئلة وأبرز النتائج النهائية.</li>
        <li>تجنب استعمال المصحح الأبيض في ورقة الامتحان واستعمل خطاً خفيفاً للشطب.</li>
      </ul>
    `);
  }
}

function handleAboutInfo(key) {
  const map = {
    share: ["شارك معنا", `<p>هل لديك ملخصات أو مواضيع بكالوريا منظمة؟ يمكنك إرسالها عبر مجتمع Telegram الرسمي أو استخدام صفحة <a href="./admin.html" class="yd-accent-text font-bold underline">Admin JSON</a> لإضافتها بسرعة.</p>`],
    rate: ["قيّم تجربتك", `<p>يسعدنا سماع رأيك لتطوير منصة ديور دروسك باستمرار. تواصل معنا عبر قناة Telegram أو البريد الإلكتروني في نافذة «اتصل بنا».</p>`],
    support: ["ادعم المنصة", `<p>أفضل دعم للمنصة هو مشاركتها مع زملائك في الثانوية ومجموعات المراجعة ليصل المحتوى المجاني لكل تلميذ.</p>`],
    about: ["معلومات عن Your Dourosek", `<p>منصة تعليمية جزائرية مجانية ومبسطة تهدف لمرافقة تلاميذ البكالوريا (BAC 2027) عبر جميع الشعب الست بتنظيم الملخصات، المواضيع، الأدوات الذكية، والتوجيه الجامعي.</p>`],
  };
  const pair = map[key];
  if (pair) openInfoModal(pair[0], pair[1]);
}

function renderDirectorySections() {
  const container = document.getElementById("sections-directory");
  if (!container) return;

  const baseCardCls =
    "relative group flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-start text-center sm:text-right gap-2.5 sm:gap-3.5 min-h-[112px] sm:min-h-[84px] p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-blue-600 dark:hover:border-sky-400 active:scale-[0.98] transition-all cursor-pointer";

  container.innerHTML = DIRECTORY_SECTIONS.map((sec) => {
    const cardsHtml = sec.items
      .map((item, idx) => {
        const badge = item.badge
          ? `<span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30">${escapeHtml(item.badge)}</span>`
          : "";
        const shareUrl = item.href ? item.href : "./index.html#catalog-section";
        const inner = `
          ${badge}
          <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${item.tint}">
            ${item.icon}
          </span>
          <span class="text-sm font-extrabold leading-snug text-slate-900 dark:text-slate-100 flex-1 min-w-0">
            ${escapeHtml(item.label)}
          </span>
          <span data-share-trigger data-share-title="${escapeHtml(item.label)}" data-share-url="${escapeHtml(shareUrl)}" role="button" tabindex="0" aria-label="مشاركة" title="مشاركة سريعة"
            class="hidden sm:inline-flex w-7 h-7 rounded-lg items-center justify-center text-slate-400 hover:text-blue-700 dark:hover:text-sky-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 shrink-0 transition-colors">
            ${I('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.3 10.8 7.4-4.6m-7.4 7 7.4 4.6"/>', "w-3.5 h-3.5")}
          </span>
        `;
        if (item.href) {
          return `<a href="${item.href}" class="${baseCardCls}">${inner}</a>`;
        }
        return `<button type="button" data-dir-sec="${escapeHtml(sec.title)}" data-dir-idx="${idx}" class="${baseCardCls}">${inner}</button>`;
      })
      .join("");

    return `
      <div>
        <div class="flex items-center gap-2.5 mb-3.5">
          <span class="w-1.5 h-5 rounded-full bg-blue-700 dark:bg-sky-400 shrink-0"></span>
          <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">${escapeHtml(sec.title)}</h3>
        </div>
        <div class="grid grid-cols-2 gap-3 sm:gap-4">${cardsHtml}</div>
      </div>
    `;
  }).join("");

  container.querySelectorAll("button[data-dir-sec]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target.closest("[data-share-trigger]")) return;
      const sec = DIRECTORY_SECTIONS.find((s) => s.title === btn.getAttribute("data-dir-sec"));
      const item = sec?.items[Number(btn.getAttribute("data-dir-idx"))];
      if (!item) return;
      if (item.action === "filter") openFilteredViewer(item);
      else if (item.action === "pomodoro") openPomodoroModal();
      else if (item.action === "scroll" && item.target) {
        document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" });
      } else if (item.action === "tool") handleSmartTool(item.tool);
      else if (item.action === "info") handleAboutInfo(item.info);
      else if (item.action === "contact") {
        document.querySelector("[data-open-contact]")?.click();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  activeStreamFilter = getSavedStream();
  updateStreamTriggerUI();
  renderStreamModalOptions();
  renderDirectorySections();

  document.getElementById("stream-selector-trigger")?.addEventListener("click", openStreamModal);
  document.getElementById("yd-stream-backdrop")?.addEventListener("click", closeStreamModal);
  document.querySelectorAll("[data-close-stream-modal]").forEach((b) => b.addEventListener("click", closeStreamModal));

  document.getElementById("yd-info-backdrop")?.addEventListener("click", closeInfoModal);
  document.querySelectorAll("[data-close-info-modal]").forEach((b) => b.addEventListener("click", closeInfoModal));

  document.getElementById("close-catalog-viewer-btn")?.addEventListener("click", () => {
    lastActiveItem = null;
    document.getElementById("catalog-viewer-section")?.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeStreamModal(); closeInfoModal(); }
  });
});
