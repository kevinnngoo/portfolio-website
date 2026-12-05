// Keep the footer year current.
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Mark the nav link for the section currently in view.
const links = new Map(
  [...document.querySelectorAll(".site-nav__links a")].map((a) => [a.hash.slice(1), a])
);

if ("IntersectionObserver" in window && links.size) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        links.get(entry.target.id)?.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

// Mobile menu: toggle, close on link choice, Escape, or tap outside.
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".site-nav__toggle");
if (nav && toggle) {
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  // Space is handled here rather than left to the browser's built-in button
  // activation, which can drop the click under rapid input. Like a native
  // button, it toggles on key release.
  toggle.addEventListener("keydown", (e) => {
    if (e.key === " ") e.preventDefault();
  });
  toggle.addEventListener("keyup", (e) => {
    if (e.key === " ") {
      e.preventDefault();
      setOpen(!nav.classList.contains("is-open"));
    }
  });
  nav.querySelectorAll(".site-nav__links a").forEach((a) =>
    a.addEventListener("click", () => setOpen(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) setOpen(false);
  });
  // Non-modal disclosure: tabbing out of the header closes it rather than
  // leaving an open panel over content that now has focus.
  nav.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
  });
  // Crossing to the desktop layout resets the menu so it never reopens stale.
  const desktop = window.matchMedia("(min-width: 30.0625rem)");
  desktop.addEventListener("change", () => setOpen(false));
}
