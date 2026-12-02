/* Coupes dans le vélo (budget 2027) : ouvre la fenêtre plein écran depuis la
   bannière de l'accueil (ou l'adresse #coupes), la ferme (×, bouton de fin,
   Échap), garde le focus dedans et fait apparaître les écrans au défilement. */
(function () {
  const fenetre = document.getElementById("coupes");
  const bouton = document.getElementById("alerte-coupes");
  if (!fenetre || !bouton) return;
  const defile = fenetre.querySelector(".coupes-defile");
  const fermer = fenetre.querySelector(".coupes-fermer");
  const mouvementReduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dernierFocus = null;

  // Apparition des écrans quand ils entrent dans la fenêtre
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((en) => { if (en.isIntersecting) en.target.classList.add("vu"); });
  }, { root: defile, threshold: 0.3 });
  fenetre.querySelectorAll(".coupes-ecran").forEach((e) => obs.observe(e));

  function ouvrir() {
    dernierFocus = document.activeElement;
    fenetre.hidden = false;
    document.body.classList.add("coupes-ouvert");
    defile.scrollTop = 0;
    fermer.focus();
    if (!mouvementReduit) {
      fenetre.classList.remove("secoue"); void fenetre.offsetWidth; fenetre.classList.add("secoue");
    }
    if (location.hash !== "#coupes") history.replaceState(null, "", "#coupes");
  }
  function fermerFenetre() {
    fenetre.hidden = true;
    document.body.classList.remove("coupes-ouvert");
    if (location.hash === "#coupes") history.replaceState(null, "", location.pathname + location.search);
    (dernierFocus && dernierFocus.focus ? dernierFocus : bouton).focus();
  }

  bouton.addEventListener("click", ouvrir);
  fermer.addEventListener("click", fermerFenetre);
  fenetre.querySelectorAll("[data-fermer]").forEach((b) => b.addEventListener("click", fermerFenetre));

  fenetre.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); fermerFenetre(); return; }
    if (e.key !== "Tab") return;
    // Le focus reste dans la fenêtre
    const focusables = [...fenetre.querySelectorAll("a[href], button")].filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const premier = focusables[0], dernier = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });

  // Flèches ‹ › sur ordinateur (cachées sur écran tactile, en CSS), comme recap-velo
  const ecrans = [...fenetre.querySelectorAll(".coupes-ecran")];
  const flechePrec = fenetre.querySelector(".coupes-fleche.prec");
  const flecheSuiv = fenetre.querySelector(".coupes-fleche.suiv");
  function ecranCourant() {
    // L'écran dont le haut est le plus proche du haut de la zone qui défile
    let meilleur = 0, ecart = Infinity;
    ecrans.forEach((e, i) => {
      const d = Math.abs(e.offsetTop - defile.scrollTop);
      if (d < ecart) { ecart = d; meilleur = i; }
    });
    return meilleur;
  }
  function allerA(i) {
    if (i < 0 || i >= ecrans.length) return;
    defile.scrollTo({ top: ecrans[i].offsetTop, behavior: mouvementReduit ? "auto" : "smooth" });
  }
  function majFleches() {
    const bas = defile.scrollTop + defile.clientHeight >= defile.scrollHeight - 4;
    flechePrec.hidden = ecranCourant() === 0;
    flecheSuiv.hidden = bas;
  }
  flechePrec.addEventListener("click", () => allerA(ecranCourant() - 1));
  flecheSuiv.addEventListener("click", () => allerA(ecranCourant() + 1));
  defile.addEventListener("scroll", majFleches, { passive: true });
  addEventListener("resize", majFleches);
  bouton.addEventListener("click", () => requestAnimationFrame(majFleches));

  if (location.hash === "#coupes") { ouvrir(); requestAnimationFrame(majFleches); }
})();
