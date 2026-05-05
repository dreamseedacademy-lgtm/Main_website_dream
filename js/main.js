/* Dream Seed Academy — global scripts
   - dark mode toggle (localStorage)
   - mobile nav
   - active nav highlighting
   - reveal animations
   - smooth scroll (in-page)
   - stats counter (Home, optional on other pages) */

(function () {
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  function setTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("dsa_theme", t); } catch { /* ignore */ }
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) btn.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode");
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("dsa_theme"); } catch { /* ignore */ }
    if (saved === "light" || saved === "dark") return setTheme(saved);
    const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches ?? false;
    setTheme(prefersLight ? "light" : "dark");
  }

  function initThemeToggle() {
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  function initMobileNav() {
    const btn = document.querySelector("[data-nav-toggle]");
    const links = document.querySelector("[data-nav-links]");
    if (!btn || !links) return;
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      links.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      links.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  function initActiveNav() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll("[data-nav-links] a").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (!href) return;
      if (href === path) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function initSmoothScroll() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^=\"#\"]");
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  }

  function initReveal() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!els.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
  }

  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-counter]"));
    if (!counters.length) return;
    const animate = (el) => {
      const to = Number(el.getAttribute("data-counter-to") || "0");
      const duration = Math.max(600, Number(el.getAttribute("data-counter-duration") || "1200"));
      const start = performance.now();
      const from = 0;

      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(from + (to - from) * eased);
        el.textContent = val.toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };

      if (prefersReduced) {
        el.textContent = to.toLocaleString();
        return;
      }
      requestAnimationFrame(tick);
    };

    if (prefersReduced || !("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          animate(en.target);
          io.unobserve(en.target);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => io.observe(el));
  }

  initTheme();
  initThemeToggle();
  initMobileNav();
  initActiveNav();
  initSmoothScroll();
  initReveal();
  initCounters();
})();

