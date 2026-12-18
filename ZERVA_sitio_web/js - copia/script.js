(() => {
  "use strict";
  const body = document.body;
  const hero = document.querySelector(".hero");
  const menuButton = document.getElementById("mbtn");
  const menu = document.getElementById("menu");
  const backdrop = document.getElementById("mfondo");
  const track = document.getElementById("track");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mantiene la portada clara y aplica el tema oscuro al salir de ella.
  if (hero && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      body.dataset.t = entries[0].isIntersecting ? "portada" : "verde";
    }, { threshold: 0.08 });
    observer.observe(hero);
  }

  // Carrusel manual: sin movimiento automático para facilitar la lectura.
  const step = () => track ? Math.max(260, track.clientWidth * 0.75) : 260;
  document.getElementById("prev")?.addEventListener("click", () => {
    track?.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" });
  });
  document.getElementById("next")?.addEventListener("click", () => {
    track?.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" });
  });

  const closeMenu = (returnFocus = false) => {
    menu?.classList.remove("on");
    backdrop?.classList.remove("on");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menú");
    menu?.setAttribute("aria-hidden", "true");
    if (menu) menu.inert = true;
    if (returnFocus) menuButton?.focus();
  };
  const openMenu = () => {
    menu?.classList.add("on");
    backdrop?.classList.add("on");
    menuButton?.setAttribute("aria-expanded", "true");
    menuButton?.setAttribute("aria-label", "Cerrar menú");
    menu?.setAttribute("aria-hidden", "false");
    if (menu) menu.inert = false;
    menu?.querySelector("a")?.focus();
  };
  menuButton?.addEventListener("click", () => {
    if (menu?.classList.contains("on")) closeMenu();
    else openMenu();
  });
  backdrop?.addEventListener("click", () => closeMenu(true));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu?.classList.contains("on")) closeMenu(true);
  });
  menu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");
      if (!target || !target.startsWith("#")) return;
      const destination = document.querySelector(target);
      if (!destination) return;
      event.preventDefault();
      closeMenu();
      destination.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });
})();
