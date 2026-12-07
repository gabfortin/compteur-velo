(function () {
  const reglages = document.currentScript ? document.currentScript.dataset : {};
  const barre = document.querySelector(reglages.barre || "header.site-header");
  if (!barre || !("IntersectionObserver" in window)) return;

  barre.classList.add("titre-en-vue");

  document.addEventListener("DOMContentLoaded", () => {
    const titre = document.querySelector(reglages.titre || ".hero h1");
    if (!titre) {
      barre.classList.remove("titre-en-vue");
      return;
    }

    let observateur;
    const observer = () => {
      observateur?.disconnect();
      const bas = Math.max(0, Math.round(barre.getBoundingClientRect().bottom));
      observateur = new IntersectionObserver(([e]) => {
        barre.classList.toggle("titre-en-vue", e.isIntersecting);
      }, { rootMargin: `-${bas}px 0px 0px 0px` });
      observateur.observe(titre);
    };
    observer();
    window.matchMedia("(max-width: 760px)").addEventListener("change", observer);

    requestAnimationFrame(() => requestAnimationFrame(() => barre.classList.add("titre-anime")));
  });
})();
