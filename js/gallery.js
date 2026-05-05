/* Gallery lightbox (frontend-only) */

(function () {
  const grid = document.querySelector("[data-gallery]");
  if (!grid) return;

  const lb = document.querySelector("[data-lightbox]");
  const img = lb?.querySelector("[data-lightbox-img]");
  const title = lb?.querySelector("[data-lightbox-title]");
  const closeBtn = lb?.querySelector("[data-lightbox-close]");

  if (!lb || !img || !title || !closeBtn) return;

  const items = Array.from(grid.querySelectorAll("a[data-full]"));
  let idx = 0;

  function openAt(i) {
    idx = Math.max(0, Math.min(items.length - 1, i));
    const a = items[idx];
    const full = a.getAttribute("data-full") || a.href;
    const cap = a.getAttribute("data-caption") || a.getAttribute("aria-label") || "Photo";
    img.setAttribute("src", full);
    img.setAttribute("alt", cap);
    title.textContent = cap;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function next(step) {
    const n = (idx + step + items.length) % items.length;
    openAt(n);
  }

  grid.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-full]");
    if (!a) return;
    e.preventDefault();
    const i = items.indexOf(a);
    openAt(i >= 0 ? i : 0);
  });

  closeBtn.addEventListener("click", close);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") next(1);
    if (e.key === "ArrowLeft") next(-1);
  });
})();

