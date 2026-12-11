(() => {
  "use strict";

  const { i18n, memos } = window.SITE_DATA;
  const root = document.documentElement;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const translated = [...document.querySelectorAll("[data-i18n]")];
  const translatedLabels = [...document.querySelectorAll("[data-i18n-label]")];
  const header = document.querySelector(".site-header");
  const navLinks = [...document.querySelectorAll(".nav-links a, .ruler-nav a")];
  const sections = [...document.querySelectorAll("main[id], main section[id]")];
  const rulerPct = document.getElementById("rulerPct");
  const rulerCursor = document.getElementById("rulerCursor");
  const rulerTrack = rulerCursor.parentElement;
  const modal = document.getElementById("memoModal");
  const dialog = modal.querySelector(".modal-dialog");
  const modalClose = document.getElementById("modalClose");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalFooter = document.getElementById("modalFooter");
  const toast = document.getElementById("toast");
  const copyEmail = document.getElementById("copyEmailBtn");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const workCards = document.querySelectorAll(".work-card[data-category]");
  const scrambles = new Map();
  let openMemo = null;
  let memoTrigger;
  let toastTimer;
  let toastKey;
  let scrollFrame = 0;
  let activeHash;

  function readPreference(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // The controls still work when browser storage is unavailable.
    }
  }

  let language = readPreference("shawn-site-lang") === "en" ? "en" : "zh";
  let theme = readPreference("shawn-site-theme") === "dark" ? "dark" : "light";
  const t = key => i18n[language][key] ?? i18n.zh[key];

  function renderTheme() {
    const dark = theme === "dark";
    root.dataset.theme = theme;
    themeLabel.dataset.i18n = dark ? "themeLight" : "themeDark";
    themeLabel.textContent = t(themeLabel.dataset.i18n);
    themeIcon.textContent = dark ? "☼" : "◐";
    themeToggle.setAttribute("aria-label", t(dark ? "switchLight" : "switchDark"));
  }

  function renderLanguage() {
    stopScrambles();
    root.lang = language === "zh" ? "zh-CN" : "en";
    langToggle.querySelector(".lang-zh").classList.toggle("lang-active", language === "zh");
    langToggle.querySelector(".lang-en").classList.toggle("lang-active", language === "en");

    for (const node of translated) {
      const value = t(node.dataset.i18n);
      if (typeof value === "string") node.textContent = value;
      if (node.hasAttribute("data-scramble")) node.dataset.scramble = node.textContent;
    }
    for (const node of translatedLabels) {
      node.setAttribute("aria-label", t(node.dataset.i18nLabel));
    }
    renderTheme();
    if (openMemo) renderMemo();
    if (toastKey) toast.textContent = t(toastKey);
    queueScrollUpdate();
  }

  langToggle.addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    savePreference("shawn-site-lang", language);
    renderLanguage();
  });
  themeToggle.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    savePreference("shawn-site-theme", theme);
    renderTheme();
  });

  function filterProjects(selected) {
    const category = selected.dataset.filter;
    for (const button of filterButtons) {
      button.classList.toggle("active", button === selected);
      button.setAttribute("aria-pressed", String(button === selected));
    }
    for (const card of workCards) {
      const matches = category === "all" || card.dataset.category.split(/\s+/).includes(category);
      card.classList.toggle("is-hidden", !matches);
    }
    queueScrollUpdate();
  }

  for (const button of filterButtons) {
    button.addEventListener("click", () => filterProjects(button));
  }
  filterProjects(filterButtons.find(button => button.classList.contains("active")));

  function renderMemo() {
    modalKicker.textContent = openMemo.kicker[language];
    modalTitle.textContent = openMemo.title[language];
    const sections = document.createDocumentFragment();
    for (const section of openMemo.sections[language]) {
      const heading = document.createElement("h4");
      heading.textContent = section.h;
      const list = document.createElement("ul");
      for (const item of section.items) {
        const line = document.createElement("li");
        line.textContent = item;
        list.append(line);
      }
      sections.append(heading, list);
    }
    modalBody.replaceChildren(sections);

    const links = openMemo.links.map(link => {
      const anchor = document.createElement("a");
      anchor.className = link.primary ? "ext-link primary-ext" : "ext-link";
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = link.label[language];
      return anchor;
    });
    const focusedLink = [...modalFooter.children].indexOf(document.activeElement);
    modalFooter.replaceChildren(...links);
    modalFooter.hidden = links.length === 0;
    if (focusedLink >= 0) (links[focusedLink] ?? modalClose).focus({ preventScroll: true });
  }

  function closeMemo() {
    if (!openMemo) return;
    openMemo = null;
    modal.classList.remove("open");
    root.classList.remove("memo-open");
    memoTrigger.focus({ preventScroll: true });
  }

  for (const trigger of document.querySelectorAll("[data-memo]")) {
    trigger.addEventListener("click", () => {
      const memo = memos[trigger.dataset.memo];
      if (!memo) return;
      memoTrigger = trigger;
      openMemo = memo;
      renderMemo();
      modal.classList.add("open");
      root.classList.add("memo-open");
      dialog.scrollTop = 0;
      modalClose.focus({ preventScroll: true });
    });
  }
  modalClose.addEventListener("click", closeMemo);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeMemo();
  });
  document.addEventListener("keydown", event => {
    if (!openMemo) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMemo();
    }
    if (event.key === "Tab") {
      const first = modalClose;
      const last = modalFooter.lastElementChild ?? first;
      const focused = document.activeElement;
      if (!dialog.contains(focused) || focused === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  });

  function copyWithSelection(value) {
    const focused = document.activeElement;
    const field = document.createElement("textarea");
    field.value = value;
    field.readOnly = true;
    field.style.cssText = "position: fixed; top: 0; left: 0; opacity: 0;";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      focused?.focus({ preventScroll: true });
    }
  }

  function showToast(key) {
    toastKey = key;
    toast.textContent = t(key);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toastKey = null;
    }, 2600);
  }

  copyEmail.addEventListener("click", async () => {
    const address = copyEmail.dataset.email;
    let copied;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      copied = copyWithSelection(address);
    }
    showToast(copied ? "toastCopied" : "toastCopyFailed");
  });

  function updateScroll() {
    scrollFrame = 0;
    const scrollTop = window.scrollY;
    const range = root.scrollHeight - window.innerHeight;
    const progress = range > 0 ? Math.min(1, Math.max(0, scrollTop / range)) : 0;
    const trackRange = Math.max(0, rulerTrack.clientHeight - rulerCursor.offsetHeight);
    const readingLine = header.offsetHeight + Math.min(110, window.innerHeight * 0.18);
    let current = "#top";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) current = `#${section.id}`;
    }
    if (range > 0 && scrollTop >= range - 1) current = `#${sections.at(-1).id}`;

    const percent = `${String(Math.round(progress * 100)).padStart(2, "0")}%`;
    if (rulerPct.textContent !== percent) rulerPct.textContent = percent;
    rulerCursor.style.top = `${progress * trackRange}px`;
    if (current === activeHash) return;
    activeHash = current;
    for (const link of navLinks) {
      const active = link.hash === activeHash;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function queueScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }

  window.addEventListener("scroll", queueScrollUpdate, { passive: true });
  window.addEventListener("resize", queueScrollUpdate);
  if ("ResizeObserver" in window) new ResizeObserver(queueScrollUpdate).observe(document.body);

  for (const card of document.querySelectorAll(".metric-card")) {
    card.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || motion.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, { passive: true });
  }

  function stopScrambles() {
    for (const [node, timer] of scrambles) {
      clearTimeout(timer);
      delete node.dataset.scrambleFrame;
    }
    scrambles.clear();
  }

  function scramble(node) {
    const value = node.dataset.scramble;
    if (!/\d/.test(value)) return;
    const start = performance.now();
    const duration = 390;

    function tick() {
      const progress = (performance.now() - start) / duration;
      if (progress >= 1) {
        delete node.dataset.scrambleFrame;
        scrambles.delete(node);
        return;
      }
      node.dataset.scrambleFrame = value.replace(/\d/g, (digit, index) =>
        index / value.length < progress ? digit : String(Math.floor(Math.random() * 10))
      );
      scrambles.set(node, setTimeout(tick, 55));
    }
    tick();
  }

  function initReveals() {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target;
        if (node.classList.contains("reveal")) node.classList.add("visible");
        if (node.hasAttribute("data-scramble") && !motion.matches) scramble(node);
        observer.unobserve(node);
      }
    }, { rootMargin: "0px 0px -12px 0px" });
    for (const node of document.querySelectorAll(".reveal, [data-scramble]")) {
      observer.observe(node);
    }
    root.classList.add("reveal-ready");
  }

  motion.addEventListener("change", stopScrambles);
  renderLanguage();
  initReveals();
})();
