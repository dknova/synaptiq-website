(() => {
  const nav = document.getElementById("nav"),
    bt = document.getElementById("nt"),
    nl = document.getElementById("nl");
  if (!nav || !bt) return;
  const set = (o) => {
    nav.classList.toggle("open", o);
    bt.setAttribute("aria-expanded", o);
    bt.setAttribute("aria-label", o ? "Close menu" : "Menu");
  };
  bt.addEventListener("click", (e) => {
    e.stopPropagation();
    set(!nav.classList.contains("open"));
  });
  nl.addEventListener("click", (e) => {
    if (e.target.closest("a")) set(false);
  });
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
  addEventListener("resize", () => {
    if (innerWidth > 860) set(false);
  });
  // keep the active Solutions tab visible when the tab row scrolls sideways on small screens
  const row = document.querySelector(".sl-tabs");
  if (row) {
    const show = () => {
      const a = row.querySelector(".sl-tab.on");
      if (!a || row.scrollWidth <= row.clientWidth + 2) return;
      row.scrollTo({
        left: a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2,
        behavior: "smooth",
      });
    };
    new MutationObserver(show).observe(row, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  }
})();
