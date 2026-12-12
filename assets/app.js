(() => {
  "use strict";

  const { i18n } = window.SITE_DATA;
  const root = document.documentElement;
  const pageTitles = {
    home: "titleHome",
    projects: "titleProjects",
    experience: "titleExperience",
    notes: "titleNotes"
  };
  const langKey = "shawn-site-lang";
  const themeKey = "shawn-site-theme";
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const translated = document.querySelectorAll("[data-i18n]");
  const translatedLabels = document.querySelectorAll("[data-i18n-label]");
  const copyEmail = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const scrambles = new Map();
  let toastTimer;
  let toastKey;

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

  let language = readPreference(langKey) === "en" ? "en" : "zh";
  let theme = readPreference(themeKey) === "light" ? "light" : "dark";
  const t = key => i18n[language][key] ?? i18n.zh[key];

  function renderTheme() {
    const dark = theme === "dark";
    root.dataset.theme = theme;
    if (themeLabel) {
      themeLabel.dataset.i18n = dark ? "themeLight" : "themeDark";
      themeLabel.textContent = t(themeLabel.dataset.i18n);
    }
    if (themeIcon) themeIcon.textContent = dark ? "☼" : "◐";
    themeToggle?.setAttribute("aria-label", t(dark ? "switchLight" : "switchDark"));
  }

  function renderLanguage() {
    stopScrambles();
    root.lang = language === "zh" ? "zh-CN" : "en";
    const title = t(pageTitles[document.body.dataset.page]);
    if (title) document.title = title;

    langToggle?.querySelector(".lang-zh")?.classList.toggle("lang-active", language === "zh");
    langToggle?.querySelector(".lang-en")?.classList.toggle("lang-active", language === "en");
    langToggle?.setAttribute("aria-label", t("switchLanguage"));

    for (const node of translated) {
      const value = t(node.dataset.i18n);
      if (typeof value === "string") node.textContent = value;
    }
    for (const node of translatedLabels) {
      const value = t(node.dataset.i18nLabel);
      if (typeof value === "string") node.setAttribute("aria-label", value);
    }

    renderTheme();
    if (toast && toastKey) toast.textContent = t(toastKey);
    queueNotesUpdate?.();
  }

  langToggle?.addEventListener("click", () => {
    language = language === "zh" ? "en" : "zh";
    savePreference(langKey, language);
    renderLanguage();
  });
  themeToggle?.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    savePreference(themeKey, theme);
    renderTheme();
  });
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    const savedLanguage = readPreference(langKey);
    const savedTheme = readPreference(themeKey);
    if (savedLanguage === "en" || savedLanguage === "zh") language = savedLanguage;
    if (savedTheme === "dark" || savedTheme === "light") theme = savedTheme;
    renderLanguage();
  });

  function initProjectFilters() {
    const buttons = [...document.querySelectorAll(".filter-btn[data-filter]")];
    if (!buttons.length) return;
    const cards = document.querySelectorAll(".case-card[data-category]");

    function select(selected) {
      const category = selected.dataset.filter;
      for (const button of buttons) {
        const active = button === selected;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      }
      for (const card of cards) {
        const matches = category === "all" || card.dataset.category.split(/\s+/).includes(category);
        card.classList.toggle("is-hidden", !matches);
      }
    }

    for (const button of buttons) button.addEventListener("click", () => select(button));
    select(buttons.find(button => button.classList.contains("active")) ?? buttons[0]);
  }

  function initNotesToc() {
    const entries = [...document.querySelectorAll('.notes-toc a[href^="#"]')]
      .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter(({ section }) => section);
    if (!entries.length) return;

    const header = document.querySelector(".site-header");
    let frame = 0;
    let activeLink;
    let anchorOffset;

    function update() {
      frame = 0;
      const offset = (header?.offsetHeight ?? 0) + 22;
      if (offset !== anchorOffset) {
        root.style.setProperty("--notes-anchor-offset", `${offset}px`);
        anchorOffset = offset;
      }
      let current = entries[0].link;
      for (const { link, section } of entries) {
        if (section.getBoundingClientRect().top <= offset + 16) current = link;
      }
      const scrollLimit = root.scrollHeight - window.innerHeight;
      if (scrollLimit > 0 && window.scrollY >= scrollLimit - 2) current = entries.at(-1).link;
      if (current === activeLink) return;

      activeLink = current;
      for (const { link } of entries) {
        const active = link === current;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }

    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    window.addEventListener("hashchange", queueUpdate);
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(queueUpdate);
      observer.observe(document.body);
      if (header) observer.observe(header);
    }
    update();
    return queueUpdate;
  }

  function copyWithSelection(address) {
    const focused = document.activeElement;
    const field = document.createElement("textarea");
    field.value = address;
    field.readOnly = true;
    field.style.cssText = "position: fixed; top: 0; left: 0; opacity: 0;";
    document.body.append(field);
    try {
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      focused?.focus({ preventScroll: true });
    }
  }

  copyEmail?.addEventListener("click", async () => {
    const address = copyEmail.dataset.email;
    if (!address) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      copied = copyWithSelection(address);
    }
    if (!toast) return;
    toastKey = copied ? "toastCopied" : "toastCopyFailed";
    toast.textContent = t(toastKey);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toastKey = null;
    }, 2600);
  });

  function stopScrambles() {
    for (const finish of scrambles.values()) finish();
  }

  function scramble(node) {
    const value = node.textContent;
    if (!/\d/.test(value)) return;

    const original = document.createElement("span");
    original.className = "scramble-original";
    original.textContent = value;
    const visual = document.createElement("span");
    visual.className = "scramble-frame";
    visual.setAttribute("aria-hidden", "true");
    node.classList.add("scrambling");
    node.replaceChildren(original, visual);

    const start = performance.now();
    let timer;

    function finish() {
      clearTimeout(timer);
      node.textContent = value;
      node.classList.remove("scrambling");
      scrambles.delete(node);
    }

    function tick() {
      const progress = (performance.now() - start) / 360;
      if (progress >= 1) {
        finish();
        return;
      }
      visual.textContent = value.replace(/\d/g, (digit, index) =>
        index / value.length < progress ? digit : String(Math.floor(Math.random() * 10))
      );
      timer = setTimeout(tick, 50);
    }

    scrambles.set(node, finish);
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
    });

    for (const node of document.querySelectorAll(".reveal, [data-scramble]")) observer.observe(node);
    root.classList.add("reveal-ready");
    motion.addEventListener("change", stopScrambles);
  }

  document.querySelector(".nav-links a.active")?.setAttribute("aria-current", "page");
  const queueNotesUpdate = initNotesToc();
  renderLanguage();
  initProjectFilters();
  initReveals();
})();
