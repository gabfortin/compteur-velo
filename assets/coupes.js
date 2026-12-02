/* Coupes dans le vélo (budget 2027) : ouvre la fenêtre plein écran depuis la
   bannière de l'accueil (ou l'adresse #coupes), la ferme (×, bouton de fin,
   Échap), garde le focus dedans, fait apparaître les écrans au défilement et
   reprend la navigation de recap-velo (segments, toucher, flèches). */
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

  /* Mécanisme calqué sur recap-velo : barre en segments (un par écran),
     toucher pour avancer, flèches ‹ › sur ordinateur, indice tactile. */
  const ecrans = [...fenetre.querySelectorAll(".coupes-ecran")];
  const progression = fenetre.querySelector(".coupes-progression");
  const segments = ecrans.map(() => {
    const seg = document.createElement("i");
    progression.appendChild(seg);
    return seg;
  });
  const flechePrec = fenetre.querySelector(".coupes-fleche.prec");
  const flecheSuiv = fenetre.querySelector(".coupes-fleche.suiv");

  // Écran courant : le dernier dont le haut a passé le tiers de la zone qui
  // défile (tout en bas, c'est le dernier écran)
  function ecranCourant() {
    if (defile.scrollTop + defile.clientHeight >= defile.scrollHeight - 4) return ecrans.length - 1;
    const haut = defile.getBoundingClientRect().top, seuil = defile.clientHeight * 0.35;
    let courant = 0;
    ecrans.forEach((e, i) => { if (e.getBoundingClientRect().top - haut <= seuil) courant = i; });
    return courant;
  }
  function allerA(i) {
    if (i < 0 || i >= ecrans.length) return;
    defile.scrollTo({ top: ecrans[i].offsetTop, behavior: mouvementReduit ? "auto" : "smooth" });
  }
  function maj() {
    const courant = ecranCourant();
    segments.forEach((seg, i) => seg.classList.toggle("rempli", i <= courant));
    const bas = defile.scrollTop + defile.clientHeight >= defile.scrollHeight - 4;
    flechePrec.hidden = courant === 0;
    flecheSuiv.hidden = bas;
  }
  flechePrec.addEventListener("click", () => allerA(ecranCourant() - 1));
  flecheSuiv.addEventListener("click", () => allerA(ecranCourant() + 1));
  defile.addEventListener("scroll", maj, { passive: true });

  // Molette et pavé tactile : un geste = un écran. L'aimantation seule
  // ramènerait un petit coup de molette à l'écran de départ. L'inertie du
  // pavé tactile envoie une rafale d'événements : on attend qu'elle se calme
  // (et que l'animation ait le temps de finir) avant d'accepter un autre geste.
  // Un écran plus haut que la fenêtre défile normalement jusqu'à son bord.
  let verrou = false, calme = null, debutVerrou = 0;
  function deborde(i, sens) {
    const e = ecrans[i], zone = defile.getBoundingClientRect(), r = e.getBoundingClientRect();
    return sens > 0 ? r.bottom > zone.bottom + 2 : r.top < zone.top - 2;
  }
  function pas(sens) {
    const courant = ecranCourant();
    if (deborde(courant, sens)) return false;
    allerA(courant + sens);
    return true;
  }
  defile.addEventListener("wheel", (e) => {
    if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;   // zoom, glissement horizontal
    const sens = Math.sign(e.deltaY);
    if (!sens) return;
    if (!verrou && deborde(ecranCourant(), sens)) return;               // lecture d'un écran trop haut
    e.preventDefault();
    clearTimeout(calme);
    calme = setTimeout(() => { if (Date.now() - debutVerrou > 500) verrou = false; else calme = setTimeout(() => { verrou = false; }, 500); }, 180);
    if (verrou) return;
    if (pas(sens)) { verrou = true; debutVerrou = Date.now(); }
  }, { passive: false });

  // Clavier : flèches, Page suivante/précédente, espace, Début/Fin
  fenetre.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const surBouton = e.target.closest("a, button");
    const sens = { ArrowDown: 1, PageDown: 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1 }[e.key]
      ?? (e.key === " " && !surBouton ? (e.shiftKey ? -1 : 1) : 0);
    if (e.key === "Home") { e.preventDefault(); allerA(0); return; }
    if (e.key === "End") { e.preventDefault(); allerA(ecrans.length - 1); return; }
    if (!sens) return;
    if (pas(sens)) e.preventDefault();
  });
  addEventListener("resize", maj);
  bouton.addEventListener("click", () => requestAnimationFrame(maj));

  // Toucher pour avancer : tiers gauche = écran précédent, reste = écran
  // suivant. Le défilement au doigt, à la molette et au clavier passe aussi
  // d'un écran à l'autre (aimantation obligatoire, coupes.css) ; un glissement
  // ou une sélection de texte n'avance pas.
  let appui = null;
  const INTERACTIF = "a, button, input, select, textarea, summary, label, [role='button']";
  defile.addEventListener("pointerdown", (e) => {
    appui = e.isPrimary ? { x: e.clientX, y: e.clientY, t: Date.now() } : null;
  });
  defile.addEventListener("click", (e) => {
    const a = appui; appui = null;
    if (!a || e.button !== 0 || e.target.closest(INTERACTIF)) return;
    if (Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10 || Date.now() - a.t > 600) return;
    const sel = getSelection && getSelection();
    if (sel && !sel.isCollapsed) return;
    const courant = ecranCourant();
    allerA(e.clientX < innerWidth / 3 ? courant - 1 : courant + 1);
  });

  // Indice sur écran tactile
  if (matchMedia("(pointer: coarse)").matches) {
    fenetre.querySelectorAll(".defiler").forEach((p) => {
      p.firstChild.textContent = "Touchez l'écran ou faites défiler ";
    });
  }

  if (location.hash === "#coupes") { ouvrir(); requestAnimationFrame(maj); }
})();
