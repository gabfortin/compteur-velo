# Repères dans le code

Le code (pages et scripts) n'a pas de commentaires : tout ce qui est servi se
lit dans le code source, et le dépôt est public (règle du 5 décembre 2026, voir
`~/Developer/CLAUDE.md`). Les explications qui étaient en commentaires sont
ici, par fichier ; chacune est rattachée à la ligne de code qu'elle précédait
(entre accents graves). Les fichiers communs sont expliqués dans
`outils/communs/CODE.md`.

## `assets/app.js`

- `const allChartData = {};   // horaire, HOURLY_DAYS derniers jours` : Compteurs Vélo Montréal — logique de la page. Ce fichier est statique : il n'est plus généré par genMap.py. Les données (data/site.json) sont chargées par assets/boot.js, qui les expose dans window.SITE_DATA puis charge ce script.
- `const allChartData = {};` : horaire, HOURLY_DAYS derniers jours
- `const allDailyData = {};` : totaux journaliers, fenêtre complète
- `const hourProfile  = {};` : {période: [24 totaux par heure]} pour périodes > HOURLY_DAYS
- `let hashSyncEnabled = false;` : Désactivé jusqu'à ce que la restauration initiale depuis l'URL soit réglée, pour que la sélection du compteur par défaut n'écrase pas un lien partagé.
- `function expandHourRuns(runs) {` : Les étiquettes horaires sont stockées en plages d'heures consécutives ([première étiquette, nombre d'heures]) pour alléger le fichier.
- `const counterSuccessors = SITE_DATA.counterSuccessors || {};` : Compteurs remplacés par un nouvel identifiant au même emplacement ({ancien: nouveau}, calculé par genMap.py). L'ancien reste dans les données (statistiques par arrondissement, liens partagés) mais n'apparaît plus sur la carte ni dans les listes de choix : son marqueur rouge cachait le nouveau compteur, actif.
- `const pickerCounters = arr => (countersByArrondissement[arr] || []).fi` : Compteurs proposés dans les listes de choix d'un arrondissement
- `const CITY_FUNDING_GAP_SOURCE = {` : Coupure de financement municipal (printemps 2026) : la Ville a cessé de financer le traitement des données Éco-Compteur, et certains compteurs n'ont transmis aucune donnée valide pendant plusieurs semaines (reprise début mai 2026). Plages vérifiées compteur par compteur à partir des données journalières (trou commençant entre janvier et avril 2026, avec reprise en mai 2026) — ne touche pas tout le réseau.
- `const COMPTEUR_BRISE = new Set(['vf-100007390']);` : Compteurs signalés comme brisés par le fabricant (Éco-Compteur) : leurs données ne sont pas fiables et l'achalandage réel est probablement plus élevé que celui affiché. Information transmise directement par Éco-Compteur (pas une source publique).
- `if (days > HOURLY_DAYS) return buildDailyData(instance, days);` : Au-delà de HOURLY_DAYS, seules les données journalières existent (la vue timeline est alors désactivée).
- `const instMax = getMaxDate(allLabels) || globalMaxDate;` : Ancrer la fenêtre sur la date max propre à ce compteur, pour éviter qu'un écart de fraîcheur entre sources (ex. det- vs vf-) ne décale la fenêtre vers une période sans données.
- `if (days === 7 && instMax) {` : Pour la vue 7 jours, générer la grille horaire complète et remplir les heures manquantes avec null (les jours sans données apparaissent comme des gaps) Pour la vue 7 jours, générer tous les jours du calendrier (les jours sans données apparaissent comme des barres à 0, potentiellement en rouge)
- `function daysWithData(instance, days) {` : Jours avec des données parmi les `days` derniers jours du compteur
- `let uniqueDays;` : Moyenne sur les jours où le compteur a transmis : la vue 7 jours complète les heures manquantes par des zéros pour le graphique, qui ne doivent pas compter.
- `[instance, combinedInstance].filter(Boolean).forEach(inst => {` : Données journalières seulement : profil horaire précalculé
- `const fmtHeure = p => parseInt(p[0], 10) + '\u00a0h';` : Typographie française : « 8 h » (espace insécable), chaque moyenne à côté de son heure.
- `const anomalies = (!combinedInstance && typeof anomalyDays !== 'undefi` : Visualisation des données manquantes Désactivé en mode combiné (les anomalies n'appartiennent qu'au compteur principal)
- `const fundingGap = !combinedInstance && CITY_FUNDING_GAP[id];` : Coupure de financement municipal (printemps 2026) Compteur concerné et plage connues (voir CITY_FUNDING_GAP) : on grise la période même si elle n'a pas été détectée comme anomalie statistique.
- `if (!combinedInstance && isDaily && missingDaySet.size) {` : Barres fantômes (vue par jour) — dataset réel pour que le hover fonctionne
- `const hourlyMulti = !isDaily && currentPeriod !== 0` : Vue horaire sur plusieurs jours : une étiquette par jour (à minuit) et une ligne sans points, plus lisible ; les points restent au survol.
- `if (!isDaily && missingDaySet.size) {` : Points rouges sur les jours suspects (vue dans le temps)
- `if (hourlyMulti && label.slice(11, 13) !== '00') return null;` : null masque l'étiquette et sa ligne de grille
- `function updatePredecessorNote(instance) {` : Fiche d'un compteur qui a pris la relève d'un autre au même emplacement : on le signale, avec les totaux annuels de l'ancien (séries gardées séparées, non additionnées).
- `combinedInstance = null;` : Reset combine state on counter switch
- `if (hashSyncEnabled && currentView === 'main') {` : Lien partagé ── tant qu'on est sur l'onglet Compteurs, l'ancre de l'URL suit le compteur affiché (voir aussi le bouton #btnShareCounter).
- `const EXCLUDED_COMBINE_PAIRS = new Set([` : Paires exclues du dropdown "Combiner avec" : capteurs non-complémentaires (rues différentes, doublons, Eco-Display, etc.). Déclaré avant l'IIFE ci-dessous, qui sélectionne le compteur par défaut et appelle selectCounter() > populateCombineSelect(), lequel référence cette constante.
- `'vf-100060991|vf-100060992',` : Avenue Westmount + Avenue Lansdowne — rues différentes
- `'vf-100052600|vf-100061409',` : Rachel 3 (Angus) + Rachel/Angus — probable doublon
- `'vf-100034805|vf-100041114',` : Gouin/Lajeunesse + Eco-Display Parc Stanley
- `'vf-100011747|vf-100047030',` : Saint-Antoine/St-Urbain + Viger/St-Urbain — intersections ≠
- `'det-00385-01|det-00421-01',` : Canadiens&Peel + René-Lévesque&Peel — points ≠ sur Peel
- `'vf-100003032|vf-300034853',  // Berri1 + Ontario&Savoie — rues différ` : 'vf-300014995|vf-300014996' — REV St-Denis Duluth/Rachel : paire valide
- `'vf-100003032|vf-300034853',` : Berri1 + Ontario&Savoie — rues différentes
- `'det-00467-01|vf-100011747',` : Viger&St-Urbain + Saint-Antoine/St-Urbain — intersections ≠
- `'det-00967-13|det-00970-01',` : Boucherville&Notre-Dame + Notre-Dame&Curatteau — points ≠
- `'det-00789-01|vf-100055268',` : Bourbonnière&Sherbrooke + Rachel/PieIX — rues différentes
- `'det-00268-02|vf-300021685',` : L-H-LaFontaine&Perras Est + A25/Gouin — rues différentes
- `'det-00268-03|vf-300021685',` : L-H-LaFontaine&Perras Ouest + A25/Gouin — rues différentes
- `'vf-100012218|vf-100052603',` : Boyer/Rosemont + Piste des Carrières — voies différentes
- `'det-00385-01|det-00402-02',` : Canadiens&Peel + Peel&Saint-Antoine — points ≠ sur Peel
- `'det-00399-01|det-00402-01',` : Notre-Dame&Peel Sud + Peel&Saint-Antoine Nord — intersections ≠
- `'det-00399-02|det-00402-01',` : Notre-Dame&Peel Nord + Peel&Saint-Antoine Nord — intersections ≠
- `'vf-100012217|vf-300014996',` : Rachel/HôteldeVille + REV St-Denis/Rachel — intersections ≠
- `'det-01364-01|det-01725-01',` : Charlevoix&Wellington + Gaétan-Laberge&A-15 — rues différentes
- `const arrOk = id => {` : Un compteur n'est éligible que si son arrondissement se résout correctement dans countersByArrondissement (sinon le remplissage du menu mobile plus bas échoue) — ex. vu après coup, ce qui causait un échec de chargement aléatoire selon le compteur tiré au hasard.
- `const healthyCounters = Object.keys(counterLocations).filter(id =>` : Compteur affiché par défaut au chargement : choisi au hasard parmi la moitié des compteurs admissibles (actifs, sans problème récent) qui ont le plus de passages, pour éviter de tomber sur un compteur peu fréquenté.
- `const COLOR_BOUCLE_LAG    = '#F59E0B';` : Groupe B – délai de publication
- `const COLOR_BOUCLE_STOPPED = '#EF4444';` : Groupe C – compteur inactif
- `if (counterSuccessors[instance]) return;` : caché sous le marqueur du nouveau compteur
- `document.getElementById('counterSelectDesktop').value = instance;` : Mettre à jour le dropdown desktop
- `const arr = counterLocations[instance].arrondissement;` : Mettre à jour les dropdowns mobile
- `function goToCounter(id) {` : Toggle vue Compteurs / Méthodologie
- `const isPhotoVideo = inst => inst.startsWith('det-');` : Type de capteur : photo/vidéo (det-) ou au sol (vf-), mêmes couleurs que les badges
- `const TYPE_COLORS = { boucle: ['rgba(100,116,110,0.62)', '#55635c'], f` : Capteurs au sol en gris (comme leur badge) : plus de mauve sur le site.
- `function typeDataset(label, data, colors, partial) {` : Série d'un graphique empilé ; `partial` éclaircit les barres de la période en cours
- `const maxVol = s.arr_rank && s.arr_rank.length ? s.arr_rank[0].vol : 1` : Classement arrondissements
- `if (typeof historicalYearlyTotals !== 'undefined' && !charts['__global` : Graphique évolution annuelle
- `const liveYears = new Set((SITE_DATA.historicalLiveYears || []).map(St` : Part des capteurs photo/vidéo dans les années tirées des données récentes ; les totaux des années antérieures (fichiers du portail) ne comptent que les capteurs au sol
- `let _hiverSeason;` : Saison retenue pour les statistiques d'hiver : la plus récente terminée (à défaut, celle en cours). La fenêtre de 12 mois peut contenir deux hivers (ex. en décembre) : on ne les additionne jamais.
- `if (shown) {` : La saison des cartes vient des données quotidiennes (tous les compteurs, décembre compris) : l'historique ne contient pas les capteurs photo/vidéo avant l'année en cours.
- `const y0 = stats.season ? parseInt(stats.season.slice(0, 4), 10) : nul` : Saison « AAAA–AA » : décembre AAAA à mars AAAA+1 ; on signale une couverture partielle
- `total: stats.coldestRidden ? stats.coldestRidden.tmin.toFixed(1) + "°C` : Minimum de la journée (souvent la nuit) : étiqueté, avec le maximum pour contexte
- `renderHiverCounterWarning(instance, hiverWeekdaysOnly ? computeWinterS` : L'avertissement par compteur porte sur la disponibilité des données, pas sur le sous-ensemble de jours choisi : toujours basé sur la semaine complète.
- `function computeBixiWinterSeasons() {` : BIXI l'hiver (introduit en 2023)
- `const maxSeason = Math.max(...keys.map(k => seasons[k]));` : Saisons antérieures au service hivernal (quelques trajets isolés) : exclues de la moyenne, sinon ces mois quasi vides la tirent vers le bas.
- `function arrCounterDaily(inst) {` : Total quotidien d'un compteur (null si aucune direction n'a de donnée)
- `const expected = (id, d) => {` : Un compteur est attendu un jour donné s'il a transmis dans les 7 jours avant ou après (les compteurs retirés l'hiver ne rendent donc pas tous les jours d'hiver incomplets)
- `const anom = typeof anomalyDays !== "undefined" && anomalyDays[id] && ` : Jour comparable : chaque compteur attendu a transmis, sans anomalie, et ce n'est ni sa première ni sa dernière journée (souvent incomplètes)
- `(COMPTEUR_BRISE.has(c.id) ? "<span class=\"arr-broken\" title=\"Compte` : Pastille « brisé » dans le nom, pas dans .arr-vol : test_site_values.py lit .arr-vol et attend exactement « inactif » ou un nombre.
- `const arrMonthLabel = m => new Date(m + "-15T12:00:00").toLocaleDateSt` : Sous-section BIXI (12 derniers mois publiés par BIXI)
- `const deps = Object.values(all.boroughs).map(x => x.dep);` : Rang et part de Montréal : sur les 19 arrondissements, y compris ceux sans compteur
- `meta: b.record && typeof weatherData !== "undefined" && weatherData[b.` : Météo seulement si le jour est dans la fenêtre météo du site (12 derniers mois de compteurs)
- `const others = b.dep - b.int - b.topDest.reduce((a, [, n]) => a + n, 0` : Destinations : l'arrondissement lui-même, les principaux autres, puis le reste
- `const strict = s.complete.length >= 14;` : Jours comparables si possible ; sinon tous les jours avec des passages
- `const def = names.reduce((b, a) => (!b || countersByArrondissement[a].` : Par défaut : l'arrondissement avec le plus de compteurs
- `let bixiScope = "all";` : Périmètre affiché : tout le réseau, ou trajets partis d'une station de la Ville de Montréal
- `function bixiSumUntil(y, mmdd) {` : Trajets de l'année y jusqu'au jour mmdd inclus (pour comparer à date égale)
- `function bixiYearColor(y, years) {` : Couleur d'une année : l'année en cours en rouge, puis des teintes de plus en plus pâles
- `const labels = [];` : Axe : 365 jours (le 29 février est regroupé avec le 28)
- `const growth = !prev ? null : s.partial` : Année en cours : croissance à date égale
- `let ref = pm ? pm[i] : null;` : Mois en cours : comparer au même nombre de jours l'an dernier
- `const top = s.top_stations || [];` : Stations les plus populaires
- `const _FR_MONTHS = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août'` : Fonctions historique compteur
- `document.getElementById('hist-btns').style.display = 'none';` : Désactivé — fonctionnalité réservée à la Vue Globale pour l'instant
- `const months   = [1,2,3,4,5,6,7,8,9,10,11,12];` : Mensuel : une ligne par année
- `const defaultB = years.find(y => y < curY) || years[years.length - 1];` : default année B = année la plus récente avant curY
- `function syncUrlHash(hash) {` : Met à jour l'ancre de l'URL sans déclencher le défilement natif du navigateur vers un élément du même id (les compteurs ont des éléments portant leur identifiant comme id) — contrairement à une affectation directe à location.hash.
- `document.getElementById('apropos-methodo').addEventListener('click', e` : Lien Méthodologie de la modale « À propos » : apropos.js ferme la modale (data-ferme-apropos), on ouvre ensuite la Méthodologie.
- `if (isMain && map) setTimeout(() => map.invalidateSize(), 0);` : La carte Leaflet peut avoir été (re)dimensionnée pendant qu'elle était masquée (ex. arrivée directe sur un autre onglet via l'URL) — recalculer sa taille.
- `const curHash = (location.hash || '').replace(/^#/, '');` : URL par onglet ── chaque vue a sa propre ancre (#global, #hiver, …), ce qui permet de la partager ou de revenir en arrière avec le bouton précédent. Sur l'onglet Compteurs, on conserve l'ancre si c'est déjà un identifiant de sinon (arrivée depuis un autre onglet) on repart d'une URL propre.
- `const target = counterSuccessors[raw] || raw;` : ancien identifiant : fiche du nouveau
- `setTimeout(() => {` : Masquer l'écran de chargement après l'initialisation (carte incluse, setTimeout ci-dessus)
- `ld.classList.add("done", "ch-sortie");` : sortie de la base commune (chargement.css)
- `const contenu = document.querySelector("main") || document.querySelect` : Arrivée : le contenu monte en sortant d'un flou

## `assets/banniere.css`

- `html.style-banniere #hiver-header { --fond: #0b4a73; --forme-a: #38bdf` : Style E « Dashboard bannière » (adopté le 2 décembre 2026, DESIGN-PAGES.md, E). Couche chargée après style.css et sobriete.css : elle garde le style B (verre, sobriété, mode sombre) et change le haut et le bas de la page : barre noire à onglets en pastilles, grande bannière de couleur pleine largeur (titre géant en Poppins, deux roues de vélo qui tournent) que le premier bloc chevauche, bas de page noir. Pas d Poppins IBM Plex Sans hiver en bleu froid, BIXI en rouge et blanc
- `html.style-banniere .container,` : Premier bloc de chaque vue : chevauche le bas de la bannière, fond opaque (le verre laisserait voir la bannière à travers)
- `html.style-banniere .stat-card,` : Accueil : tuiles de chiffres teintées de vert, pour se détacher du fond du bloc
- `html.style-banniere .dir-btn:not(.active),` : Boutons et menus secondaires non choisis (Dans le temps, Par jour, Partager, Combiner avec, Semaine complète / Lundi au vendredi…) : fond gris et bordure, sinon ils disparaissent sur le fond clair du bloc (demande de Gabriel)
- `html.style-banniere .lien-recap {` : Accueil : pastille de mise à jour et bouton du récap sur la même ligne (ordinateur)
- `padding-left: max(20px, calc((100vw - 1200px) / 2));` : 100vw : la bannière fait toute la largeur de l Poppins IBM Plex Sans Poppins IBM Plex Sans est pas public : retirer l'attribut hidden dans index.html pour les afficher
- `html.style-banniere .watermark {` : Bas de page : bande noire pleine largeur
- `@media (prefers-reduced-motion: reduce) {` : Mouvement réduit : roues immobiles, boutons sans soulèvement

## `assets/boot.js`

- `(function () {` : Démarrage de la page : charge data/site.json (généré chaque jour par genMap.py), construit les parties de la page qui dépendent des données (listes de compteurs, blocs de graphiques, pied de page), puis charge assets/app.js, qui lit les données dans window.SITE_DATA.
- `ld.classList.add('ch-erreur');` : l'animation s'arrête, le message reste
- `const desktop = document.getElementById('counterSelectDesktop');` : Liste des compteurs (ordinateur) : un groupe par arrondissement
- `byArr[name].filter(c => !(data.counterSuccessors || {})[c.value])` : Sans les compteurs remplacés par un autre au même emplacement (genMap.py)
- `const arrSelect = document.getElementById('arrondissementSelect');` : Liste des arrondissements (mobile)
- `const typeUrl = 'https://donnees.montreal.ca/dataset/cyclistes';` : Un bloc (titre + canevas) par compteur, à la suite de #noDataMsg
- `const m = /^(\d{4})-(\d{2})-(\d{2}) à (\d{2}):(\d{2})$/.exec(data.gene` : Fraîcheur des données sous chaque grand titre (DESIGN-PAGES.md, point vert). generatedAt est en UTC (« AAAA-MM-JJ à HH:MM ») : affiché à l'heure de Montréal.
- `function afficheurLogo(hier) {` : Afficheur du logo (#logo-accueil) : total des passages d'hier, tous les compteurs. C'est le chiffre de la carte « Hier » de la Vue globale (globalStats.yesterday, calculé par genMap.py et vérifié par test_sources.py). Une case par chiffre, comme l'afficheur de l'écran d'attente ; les chiffres roulent jusqu'au total quand l'écran d'attente s'en va (pas d'animation si l'appareil demande moins de mouvement).
- `const ecran = document.getElementById('loading-screen');` : Attendre la fin de l'écran d'attente (retiré par app.js), sinon l'animation se jouerait dessous
- `setTimeout(go, 20000);` : même repli que l'écran d'attente
- `const dataReady = fetch('data/site.json', { cache: 'no-cache' }).then(` : no-cache : le navigateur revalide le fichier à chaque visite (réponse 304 si rien n'a changé) pour toujours afficher les données du jour.

## `assets/chargement-velo.css`

- `.ch-velo .ch-scene { border-radius: 28px; }` : Scène d’attente « compteur de passages » (base : assets/chargement.css, modèle outils/communs/) Un vélo traverse la piste, passe sur la boucle de détection qui s afficheur du compteur roule.
- `.v-piste::after {` : ligne pointillée qui défile
- `.v-boucle {` : boucle magnétique du compteur

## `assets/coupes.css`

- `.alerte-coupes {` : Bannière lime en haut de l ancienne fenêtre plein écran « coupes » vit là-bas.

## `assets/sobriete.css`

- `h1,` : Sobriété du style B (adoptée en novembre 2026, DESIGN-PAGES.md, B, « Sobriété ») : chargée après la feuille principale, elle retire ce qui fait « tableau de bord généré » : titre en dégradé, halos de couleur, barre flottante en pilule, pilules à dégradé brillant, gros chiffres verts et étiquettes en majuscules espacées, ombres et soulèvements. Même contenu dans compteur-velo (assets/sobriete.css) et requetes-311 (docs/sobriete.css), aux sélecteurs propres à chaque site près.
- `html { background: #f1f5f2; }` : 6. Titres en couleur unie au lieu du texte rempli d en-tête (au lieu des quatre halos dans les coins), qui défile avec la page
- `.period-buttons .period-btn,` : Grande carte : plus d un bord à l une rangée de pilules
- `.dir-btn, .hist-btn, .bixi-btn { border-radius: 8px; box-shadow: none;` : Autres boutons (sens, comparer, historique) : rectangles sobres, actif en vert pâle au lieu du dégradé vert brillant
- `.counter-type-boucle, .mbadge-boucle, .arr-type-boucle {` : Badge « Capteur au sol » : gris au lieu du mauve (seule touche de mauve)
- `@media (min-width: 768px) {` : Le même traitement sur tout le site (Vue globale, Arrondissements, Hiver, BIXI) Barre : sur ordinateur, le body a 20 px de marge intérieure
- `.global-card,` : Cartes et sections : fond uni, sans ombre ni soulèvement au survol
- `.arr-bar { background: var(--accent); }` : Barres des arrondissements : couleur unie au lieu du dégradé
- `#bixi-scope .hist-btn.active {` : BIXI : bouton actif lisible (le dégradé rouge restait sous le texte rouge)

## `assets/style.css`

- `font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Sego` : IBM Plex Sans : fonts/plex-sans.css
- `body::before {` : Fond « mesh » : taches de couleur floues fixes derrière les surfaces vitrées
- `.logo-accueil { display: block; width: 112px; height: 112px; margin: 0` : Logo de la page d afficheur du compteur
- `.freshness {` : Fraîcheur des données sous chaque grand titre : point vert, comme le style D
- `.period-btn, .dir-btn, .hist-btn, .bixi-btn, .toggle-select, .combine-` : Boutons : pastilles vitrées, état actif en vert plein
- `#topbar-profile-name { position: absolute; width: 1px; height: 1px; ov` : Note neutre : compteur qui a pris la relève d écran (comme le style D).
- `#topbar-profile-wrap { display: flex; align-items: center; gap: 8px; }` : Icône Instagram : mobile seulement, et seulement si la largeur le permet
- `:root {` : Couleurs du bouton « i » et de la modale « À propos » (bloc commun ci-dessous)
- `:root:where([data-theme="dark"]) { --gf-info-fond: rgba(24,33,29,.97);` : Thème sombre forcé (futur bouton de thème : <html data-theme= >), mêmes règles que ci-dessus.
- `@media (max-width: 760px) { #topbar-profile-wrap { gap: 6px; } }` : « Faire un don », « i » et photo : 8 px entre chacun, comme dans les sites du style D (6 px sur téléphone pour tenir à 375 px).
- `#topbar-instagram { display: none; }` : barre trop chargée sur mobile : Instagram est dans « À propos »
- `.nav-link { white-space: nowrap; }` : Barre du haut sur téléphone : trois onglets, pastille pétition, « i » et photo doivent tenir sur une ligne à 375 px.
- `#nav-more-menu {` : Menu « Plus » : mobile seulement (Vue Globale, Arrondissements et BIXI y sont regroupés)
- `commune) et assets/chargement-velo.css (scène) ; ici, seulement le fon` : Écran de chargement — visible pendant le téléchargement des données inline
- `#loading-screen {` : Écran d accueil reste visible derrière, sous un flou gaussien doux
- `body .gf-don-btn { font-family: inherit; }` : Bouton « Me supporter » (don.js, commun) : même police que le reste du site
- `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filte` : Repli si backdrop-filter non supporté : surfaces plus opaques
- `.arr-type-fut    { background: rgba(29,184,96,0.12); color: #15803d; }` : Thème sombre : suit le réglage de l'appareil
- `:where(:root:not([data-theme="light"])) .leaflet-tile-pane { filter: i` : Carte : tuiles assombries, contrôles vitrés sombres
- `:where(:root:not([data-theme="light"])) #dataWarning, :where(:root:not` : Avertissements et pastilles : teintes plus claires sur fond sombre
- `:where(:root:not([data-theme="light"])) #hiver-page {` : Thèmes des pages Hiver et BIXI
- `:root:where([data-theme="dark"]) {` : Thème sombre forcé (futur bouton de thème : <html data-theme= >), mêmes règles que ci-dessus.
- `:where(:root[data-theme="dark"]) .leaflet-tile-pane { filter: invert(1` : Carte : tuiles assombries, contrôles vitrés sombres
- `:where(:root[data-theme="dark"]) #dataWarning, :where(:root[data-theme` : Avertissements et pastilles : teintes plus claires sur fond sombre
- `:where(:root[data-theme="dark"]) #hiver-page {` : Thèmes des pages Hiver et BIXI
- `:root:where([data-theme="dark"]) { --glass: rgba(24,33,29,0.94); --gla` : Thème sombre forcé (futur bouton de thème : <html data-theme= >), mêmes règles que ci-dessus.

## `confidentialite.html`

- `@media (prefers-color-scheme: dark) {` : Un seul dégradé vert derrière l appareil

## `henri-bourassa.html`, `assets/henri-bourassa.js`, `assets/henri-bourassa.css`

Page du REV Henri-Bourassa (ajoutée le 11 décembre 2026). Aucune étape de
génération : le script lit `data/site.json` (`allDailyData`,
`counterLocations`) et calcule tout dans le navigateur.

- `SITES` : compteurs retenus, d'ouest en est, et tronçon de chacun.
  Placement vérifié par les coordonnées des compteurs et des rues
  transversales (Marcelin-Wilson, Lajeunesse, De Saint-Firmin, des
  Récollets). Un site à plusieurs compteurs (`det-01282-01` + `-02`,
  `det-08888-01` + `-02`) additionne les compteurs, seulement les jours où
  tous ont des données. Exclus : `det-01269-*` (rue_1 = Christophe-Colomb dans
  `cyclistes.csv`). Ajouter un compteur : `SITES` ici, et
  `REV_HENRI_BOURASSA` dans `assets/app.js` (note « 🛣️ » dans la fiche).
- Zéros (demande de Gabriel du 11 décembre 2026) : les jours à 0 avant le
  premier passage compté d'un site sont retirés (avant la mise en service ;
  ex. `vf-300059546`, 0 de janvier à octobre 2026, et `det-01282-*`, 0 du
  17 au 26 octobre). Tous les jours suivants comptent, zéros compris.
- Limite : `allDailyData` couvre 12 mois glissants. Tous les compteurs
  retenus ont commencé en 2026, donc l'historique est complet jusqu'en
  février 2027 ; ensuite, les premiers jours sortiront de la fenêtre. Pour
  garder tout l'historique, il faudra un cache quotidien propre à la page
  (comme `hist_cache.json`).
- `COUTS` : montants recopiés des fiches fournies par Gabriel (4 images,
  décembre 2026). Les totaux autorisés des trois derniers tronçons
  recoupent exactement contrat + contingences + incidences des résolutions
  CE25 1681, CE25 0372 et CE22 1033 (procès-verbaux, pages indiquées dans
  le script). La ventilation du tronçon Marcelin-Wilson – Lajeunesse
  (annexe de l'entente Ville–STM, dossier 1247231003, CE24 0712) n'a pas
  été recoupée : le PDF du dossier n'a pas été retrouvé en ligne.
- Tronçon Lajeunesse – De Saint-Firmin affiché « Ouvert fin 2026 » : choix
  de Gabriel (11 décembre 2026) ;
  la page de la Ville parle encore d'une fin des travaux au printemps 2027.
- Encadré « 21 M$ » au-dessus des coûts : chiffre de Projet Montréal pour la
  piste cyclable seulement, fourni par Gabriel le 11 décembre 2026 (pas de
  document source lié pour l'instant). Il remplace les sommes calculées
  (68,28 M$ et 19,29 M$). En dessous : déclaration d'Alan DeSousa à la
  Commission sur les finances et l'administration du 30 novembre 2026,
  rapportée par Gabriel (pas de lien vers l'enregistrement pour l'instant).
- Liens des procès-verbaux : `ville.montreal.qc.ca/documents/Adi_Public/CE/CE_PV_ORDI_AAAA-MM-JJ_09h00_FR.pdf`
  (et `CE_ODJ_ADOPTE_ORDI_…` pour l'ordre du jour), avec `#page=`.
- `data/troncons-henri-bourassa.json` : pour chaque tronçon (`id` de
  `TRONCONS`), lignes `[lng, lat]` des segments `NOM_VOIE = Henri-Bourassa`
  de la Géobase (donnees.montreal.ca, « Géobase - réseau routier »,
  `geobase.json`) dont tous les sommets se projettent entre les deux
  intersections et à moins de 60 m de la droite qui les relie. Intersections :
  sommets communs avec Marcelin-Wilson, Lajeunesse, De Saint-Firmin et
  des Récollets. Contrôle : 2,27 + 2,56 km entre intersections pour les
  tronçons aménagés (4,9 km selon la Ville) et 2,14 km pour le tronçon en
  travaux (2,2 km selon la Ville). Les deux chaussées et quelques bretelles
  sont incluses.

## `index.html`

- `<meta charset="utf-8">` : Page statique : les données sont chargées depuis data/site.json par assets/boot.js (genMap.py ne génère plus que les données).
- `<meta property="og:type" content="website">` : Aperçu lors du partage (Open Graph / Twitter)
- `<link rel="stylesheet" href="assets/banniere.css?v=2.17.0">` : style E « Dashboard bannière »
- `<link rel="stylesheet" href="assets/coupes.css?v=2.17.0">` : bannière rouge du récap 2026 (recap-velo)
- `<div id="loading-screen" class="ch ch-voile ch-velo" role="status" ari` : Écran d'attente : base commune assets/chargement.css (outils/communs/), scène assets/chargement-velo.css
- `<a class="brand" href="./" aria-label="Compteurs Vélo Montréal"><span ` : Marque : le nom apparaît quand le grand titre sort de l'écran (titre-barre.js), sans emoji
- `<svg class="logo-accueil" id="logo-accueil" viewBox="0 0 512 512" role` : Logo : la scène de l'écran d'attente (vélo sur la boucle de détection) ; l'afficheur montre le total d'hier, tous les compteurs (globalStats.yesterday, rempli par assets/boot.js)
- `<a class="alerte-coupes" id="alerte-coupes" href="https://recap.compte` : Récap du vélo à Montréal 2026 (recap-velo) : choix entre le récap BIXI et celui des compteurs, puis ce que l'administration prévoit en 2027 (budget). L'ancienne fenêtre « coupes » vit maintenant là-bas.
- `<div id="hist-timeline-panel" style="display:none;">` : Panneau historique multi-années
- `<div class="methodo-section">` : Coupure de financement municipal
- `<a class="appel-recap" href="https://recap.compteurvelo.com/pmr-bixi" ` : Gros appel vers le récap BIXI 2026 (recap-velo) : caché (hidden) tant que le récap n'est pas public
- `<div class="gf-info-overlay" id="gfInfoOverlay">` : Popup À propos (bouton « i » de la barre du haut)
- `(function() {` : Thème sombre : couleurs par défaut des graphiques (texte, grilles), mises à jour si le mode change
- `(function () {` : Repli : ne jamais laisser l'écran de chargement bloquer la page (ex. erreur JS). Les données arrivent après l'événement « load » (fetch) : on retire l'écran sur une erreur JS ou, au pire, après 20 s.
- `const moreBtn = document.getElementById('nav-more');` : « Plus » regroupe Vue Globale, Arrondissements et BIXI (mobile)

## Repris tels quels

Commentaires qui décrivent une structure de données, schémas en texte et code mis en commentaire : retirés des fichiers publiés, repris ici mot pour mot.

`assets/app.js`, avant `const curHash = (location.hash || '').replace(/^#/, '');` :

```
compteur valide (lien partagé en cours de restauration, ou déjà sélectionné) ;
```

`assets/sobriete.css`, avant `.global-card-total { color: var(--text); }` :

```
Chiffres : couleur du texte (plus de gros chiffres verts, bleus ou rouges) ;
   étiquettes en minuscules normales
```

# Scripts, tests et automatisation

Ancien texte d'en-tête de chaque fichier, puis les repères rattachés à une fonction
ou à une ligne de code.

## `.github/workflows/tests.yml`

- `on:` : Vérifie la page statique (index.html, assets/) avec les données publiées (data/site.json) à chaque modification du code, avant la fusion.
- `- name: Chiffres affichés par la page` : Chaque chiffre affiché recalculé depuis data/site.json

## `.github/workflows/update.yml`

- `- cron: '15 13 * * *'` : 08:15 heure de Montréal en hiver (EST = UTC-5) → 13:15 UTC. En été (EDT = UTC-4), GitHub Actions ne suit pas le fuseau horaire local : ce déclencheur s'exécutera alors à 09:15 heure de Montréal.
- `- name: Incrémenter la version (patch)` : Avant la génération, pour que data/site.json affiche le nouveau numéro
- `- name: Générer les données (data/site.json)` : La page (index.html, assets/) est statique : seul data/site.json est régénéré
- `- name: Auditer les données contre les sources` : Chaque valeur publiée recalculée depuis les fichiers sources, et comparée aux totaux officiels de la Ville (jour, mois, année)
- `- name: Tester la page avec les nouvelles données` : Ne publie pas des données que la page n'arriverait pas à afficher
- `git add hist_cache.json` : Historique enrichi chaque jour (l'année en cours y reste après le 1er janvier)

## `Dockerfile`

- `RUN curl -fsSL https://github.com/aptible/supercronic/releases/downloa` : Supercronic (cron conçu pour Docker)

## `bixi_stats.py`

```text
Statistiques annuelles et mensuelles des trajets BIXI.

Deux usages :
  - module importé par genMap.py : BixiYearAggregator agrège l'année courante
    (bixi.csv) ligne par ligne ;
  - script `python3 bixi_stats.py` : construit bixi_cache.json avec les années
    complètes passées (2014 → année précédente), à partir des ZIP publiés sur
    https://bixi.com/en/open-data/. Seules les années absentes du cache sont
    téléchargées, donc l'exécution quotidienne ne fait normalement rien.

Chaque année est résumée deux fois : tout le réseau, et « Montréal » — les
trajets partis d'une station située dans l'un des 19 arrondissements de la
Ville de Montréal (hors Laval, Longueuil, Westmount, Mont-Royal, etc.). Les
stations sont situées avec les limites administratives des données ouvertes de
la Ville ; à défaut, avec la colonne d'arrondissement des fichiers 2022+.

Deux formats de CSV coexistent dans les données ouvertes BIXI :
  - 2014–2021 : start_date, start_station_code (ou emplacement_pk_start),
    end_station_code, duration_sec, is_member ; les noms et coordonnées des
    stations sont dans un fichier Stations_AAAA.csv séparé ;
  - 2022+     : STARTSTATIONNAME, STARTSTATIONARRONDISSEMENT,
    STARTSTATIONLATITUDE/LONGITUDE, ENDSTATIONNAME, STARTTIMEMS, ENDTIMEMS
    (horodatage UTC en ms, pas d'info membre).
```

- `MIN_DURATION_S = 60` : Durées retenues pour les moyennes (les trajets hors bornes restent comptés)
- `DURATION_BUCKETS_MIN = [10, 20, 30, 45, 60]` : Bornes (minutes) de la répartition des durées
- `def load_montreal_polygons():` : Limites de la Ville de Montréal
- `load_montreal_polygons()` : Polygones des 19 arrondissements de Montréal. Lit LOCAL_DISTRICTS_FILE (districts électoraux, commité dans le dépôt — même source que la résolution d'arrondissement des compteurs dans genMap.py) plutôt que d'interroger l'API CKAN à chaque génération. Retourne [(bbox, anneaux)] ou None si le fichier local est absent.
- `class _Stats` : Accumulateur pour un périmètre (tout le réseau ou Montréal).
- `class BixiYearAggregator` : Accumule les statistiques d'une année de trajets BIXI (réseau + Montréal).
- `self.station_names = {}` : code -> nom (ancien format)
- `self.station_coords = {}` : code -> (lat, lon) (ancien format)
- `self._hour_cache = {}` : heure UTC (ms // 3.6e6) -> (date, heure) locales
- `add_row()` : Ajoute une ligne de CSV (dict) — détecte le format automatiquement.
- `add_station_row()` : Ligne d'un fichier Stations_AAAA.csv (ancien format).
- `live_year()` : Année majoritaire des trajets (bixi.csv ne contient qu'une année).
- `summary()` : Résumé sérialisable ; `year` écarte les trajets d'autres années.
- `def _iter_csv_members(zf):` : Lecture des ZIP de données ouvertes
- `_iter_csv_members()` : Parcourt les CSV d'un ZIP, y compris ceux de ZIP imbriqués.
- `trip_members = []` : Stations d'abord (ancien format) pour nommer et situer les codes
- `find_zip_urls()` : {année: url} des ZIP publiés sur la page de données ouvertes BIXI.
- `return {y: max(urls, key=lambda u: len(u.rsplit('/', 1)[-1])) for y, u` : Plusieurs versions d'une même année : la plus récente a le nom le plus long (ex. DonneesOuvertes2024_0102…1112.zip)
- `merge_live()` : Ajoute l'année de bixi.csv au cache (sans écraser une année complète).
- `missing = [y for y in range(FIRST_YEAR, current_year) if 'mtl' not in ` : Une année sans résumé « Montréal » date d'avant le filtre : on la refait
- `with open(path, 'w', encoding='utf-8') as f:` : Sauvegarde après chaque année : un échec plus loin ne perd rien
- `ARR_CACHE_FILE = 'bixi_arr_cache.json'` : Trajets par arrondissement, mois par mois (page Arrondissements)  Chaque station est rattachée à l'arrondissement que BIXI lui donne (colonnes STARTSTATIONARRONDISSEMENT / ENDSTATIONARRONDISSEMENT, format 2022+), ramené au nom officiel de la Ville en ignorant accents et tirets (« Rosemont - La Petite-Patrie » → « Rosemont–La Petite-Patrie »). Colonne vide : polygones des districts électoraux, comme pour les compteurs. Hors des 19 arrondissements (Westmount, Longueuil…), le nom de BIXI est gardé tel quel. Les années passées sont résumées une fois dans ARR_CACHE_FILE (années courante − 2 et − 1, assez pour 12 mois glissants et les 12 mois d'avant) ; l'année en cours vient de bixi.csv, dans genMap.py. Les mois de plusieurs fichiers s'additionnent : un trajet n'est publié que dans un seul fichier.
- `load_arrondissement_polygons()` : [(arrondissement, bbox, anneaux)] des districts électoraux, ou [].
- `class BixiArrAggregator` : Trajets partis de / arrivés dans chaque arrondissement, par mois.
- `self.months = {}` : 'AAAA-MM' -> {arrondissement: rec}
- `self._where = {}` : (station, arrondissement BIXI) -> (nom, dans Montréal ?)
- `merge_arr_months()` : Additionne les mois de plusieurs fichiers ({mois: {arrondissement: rec}}).
- `arr_window()` : Résumé des 12 derniers mois disponibles, par arrondissement. `months` : mois fusionnés ; `last_date` : dernier jour avec des trajets ; `years_available` : années dont un fichier BIXI a été lu (pour savoir si les 12 mois précédents sont couverts).
- `update_arr_cache()` : Résume par arrondissement les deux années précédentes. Une année est refaite si le ZIP publié par BIXI a changé de nom (ex. ZIP partiel remplacé par l'année complète) ; les années trop anciennes sont retirées.

## `fetch_data.sh`

- `set -euo pipefail` : Télécharge cyclistes.csv, bixi.csv et compteurs.csv dans le répertoire courant. Ne fait aucune opération git — utilisé à la fois par update.sh (Docker) et par le workflow GitHub Actions (.github/workflows/update.yml). Écrit le résultat dans .fetch_status.env (CSV_CHANGED / BIXI_CHANGED / COMPTEURS_CHANGED) pour que l'appelant décide s'il doit régénérer le HTML.
- `echo "$LOG Interrogation de l'API CKAN pour le dataset cyclistes..."` : Récupérer les URLs via l'API CKAN (dataset cyclistes)  Les deux fichiers (SUM + Éco-Compteur) sont dans le même dataset depuis 2026. L'API retourne du JSON structuré — plus fiable que le scraping HTML.
- `req = urllib.request.Request(` : UUID du dataset (slug actuel : "cyclistes").
- `def find(pattern):` : Depuis oct. 2026, les détecteurs SUM sont publiés par année (« Velos - Comptage AAAA - Ville » → cyclistes_AAAA.csv). L'ancien cyclistes.csv n'est plus mis à jour ; on ne l'utilise qu'en repli.
- `csv_prev_url       = find(r'/cyclistes_%d\.csv$' % (year - 1))` : La fenêtre de 12 mois de genMap.py déborde toujours sur l'année précédente : on récupère aussi ces fichiers.
- `fetch_merged() {` : Télécharge $2 (année courante) dans $1, précédé de $3 (année précédente, optionnel, en-tête retiré du second fichier) — même schéma de colonnes.
- `if [ -n "$CSV_URL" ]; then` : Télécharger le CSV Détecteurs SUM (cyclistes.csv)  Années courante + précédente fusionnées dans cyclistes.csv.
- `echo "$LOG Recherche de la dernière version des données BIXI..."` : Télécharger le CSV BIXI (si une nouvelle version est disponible)
- `echo "$LOG Traitement URL compteurs vélo (${YEAR:-$(date +%Y)})..."` : Télécharger le CSV Éco-Compteurs (compteurs.csv)  $COMPTEURS_URL est déjà résolu par l'appel API CKAN ci-dessus.
- `cat > .fetch_status.env <<EOF` : Exposer le résultat à l'appelant

## `genMap.py`

- `WINDOW_DAYS = 365` : Fenêtre glissante de données publiées (data/site.json)
- `WINDOW_START = datetime.now().replace(microsecond=0) - timedelta(days=` : Début de la fenêtre, calculé une seule fois : publié dans data/site.json pour que test_data.py applique exactement la même limite.
- `HOURLY_DAYS = 90` : Au-delà de HOURLY_DAYS (comptés depuis la dernière donnée de chaque compteur), seuls les totaux journaliers sont publiés — allège les données de ~50 %.
- `PROFILE_PERIODS = (180, 365)` : Périodes > HOURLY_DAYS pour lesquelles le profil horaire (heure de pointe) est précalculé
- `total_lines = sum(1 for line in open('cyclistes.csv', encoding='utf-8'` : Compter le nombre total de lignes pour la barre de progression
- `total_lines = sum(1 for line in open('cyclistes.csv', encoding='utf-8'` : Soustraire la ligne d'en-tête
- `data = defaultdict(lambda: defaultdict(list))` : Lire le fichier CSV et grouper par instance puis par direction
- `def is_within_window(date_str):` : Filtrer les données pour garder les 12 derniers mois
- `if rows:` : Une direction sans données dans la fenêtre (ex. ancienne direction vide remplacée par « Nord ») ne compte plus : sinon le libellé du menu croit à tort que le compteur a plusieurs directions.
- `def classify_det_quality(det_data):` : Classifier les compteurs sur fût (det-)
- `classify_det_quality()` : Classifie chaque compteur det- en groupe A/B/C selon la fraîcheur des données. - A : à jour (dernière donnée complète proche du max global) - B : délai de publication (données récentes mais incomplètes) - C : compteur potentiellement inactif (aucune donnée récente)
- `def day_of(periode):` : Normaliser le format de période : '2025-11-04 14:00:00-05' → '2025-11-04'
- `all_days = [` : Date max globale (compteurs det- uniquement)
- `hours_per_day = defaultdict(set)` : Heures distinctes par jour (toutes directions confondues)
- `group    = 'A'` : Le lag est calculé par rapport à la date du jour (et non au max du jeu de données) : si la source elle-même n'a pas été rafraîchie depuis longtemps, tous les compteurs seraient sinon « à jour » les uns par rapport aux autres alors qu'ils sont en réalité périmés.
- `_DISTRICTS_FILE = 'data/districts-electoraux-2025.json'` : Intégrer velo-full-2026.csv (compteurs supplémentaires, intervalles 15 min)
- `_arrondissement_districts = None` : [(NOM_ARR, [[(lng, lat), ...], ...]), ...] — anneaux, chargé une fois
- `_point_in_ring()` : Ray casting : point (lng, lat) dans un anneau de polygone GeoJSON ?
- `_point_in_polygon()` : Un polygone GeoJSON est [anneau_extérieur, trou1, trou2, ...].
- `resolve_arrondissement()` : Trouve l'arrondissement contenant (lat, lng) par point-in-polygon sur les districts électoraux de Montréal (data/districts-electoraux-2025.json). Retombe sur 'Montréal' si aucun district ne contient le point (ex: hors de l'île).
- `load_velo_full()` : Charge compteurs.csv (intervalles 15 min), agrège à l'heure et retourne un dict compatible avec data{} : {instance_id: {'N/A': [rows]}}. - Les IDs sont préfixés 'vf-' (ex. vf-100041114) pour éviter tout conflit. - Les noms des compteurs sont résolus depuis localisation_des_compteurs_velo_update.csv et mis en cache dans velo_meta_cache.json. - Si le fichier est absent, retourne {} sans erreur.
- `localisation_noms = {}` : Charger le fichier de localisation pour nommer les compteurs (remplace Nominatim)
- `meta_cache = {}` : Charger le cache de métadonnées
- `print(f"Chargement {filepath}...")` : Agréger les passages de 15 min → horaire
- `continue` : valeur manquante (fréquent en 2025)
- `new_cids = [cid for cid in counter_info if cid not in meta_cache]` : Résoudre les nouveaux compteurs : nom depuis le fichier de localisation, arrondissement par point-in-polygon sur les districts électoraux (sans Nominatim)
- `stale_cids = [cid for cid in meta_cache` : Ré-résoudre l'arrondissement des entrées en cache encore marquées 'Montréal' (fallback historique avant l'ajout de la résolution par polygone)
- `for cid in meta_cache:` : Mettre à jour rue_1 depuis le CSV de localisation pour tous les compteurs connus
- `cutoff = WINDOW_START` : Construire la structure compatible avec data{} (fenêtre WINDOW_DAYS, même filtre)
- `all_day_keys = [hk[:10] for cid in hourly for hk in hourly[cid]]` : Date max globale dans le fichier (toutes sources confondues) pour classifier les groupes
- `vf_quality = {}` : {instance_id: {group, last_complete, last_any, lag_days}}
- `hours_per_day = defaultdict(int)` : Exclure les jours incomplets : le portail publie parfois seulement quelques heures par jour pour les données récentes.  Un jour avec moins de 12 entrées horaires est ignoré pour ne pas fausser les stats et l'heure de pointe dans la vue « 7 derniers jours ».
- `last_complete = max(complete_days) if complete_days else None` : Classifier ce compteur (Groupe A / B / C)
- `group    = 'A'` : Le lag est calculé par rapport à la date du jour (et non au max du jeu de données) : si la source elle-même n'a pas été rafraîchie depuis longtemps, tous les compteurs seraient sinon « à jour » les uns par rapport aux autres alors qu'ils sont en réalité périmés.
- `group = 'C'` : Plus de données récentes → inactif / désaffecté
- `group = 'B'` : Données récentes mais incomplètes → délai de publication
- `def has_significant_gaps(instance_data, gap_days=14, missing_ratio=0.2` : Détecter les compteurs avec des lacunes significatives dans les données
- `fetch_weather_data()` : Météo quotidienne de Montréal via Open-Meteo (archive + forecast récent).
- `def detect_anomalies(instance_data, min_ref_days=4, z_threshold=2.5, m` : Détecter les jours avec un volume anormalement bas (dysfonctionnement probable du compteur)
- `detect_anomalies()` : Détecte les jours avec un taux horaire anormalement bas par deux méthodes complémentaires, et signale si l'une ou l'autre est déclenchée : 1. Jour de semaine (z-score) : compare le taux horaire (passages/h) du jour à la moyenne (μ) et l'écart-type (σ) des jours complets (≥18h) du même jour de semaine. Signale si taux < μ − 2,5σ ET < 50% de μ. 2. Jours adjacents : compare le taux horaire aux jours complets dans une fenêtre de ±adj_window jours. Signale si taux < 25% de la moyenne des jours adjacents (≥3 jours de référence requis). Robuste à la saisonnalité.
- `min_expected_effective = max(10, typical_total * 0.25)` : Seuil dynamique : 25 % de la médiane journalière, plancher absolu à 10
- `dow_refs = [fd["total"] / fd["hours"] for ds, fd in full_days.items()` : Méthode 1 : même jour de semaine
- `adj_refs = []` : Méthode 2 : jours adjacents (±adj_window jours)
- `all_dates = set(daily.keys())` : Détecter les journées entièrement absentes dans la plage active du compteur
- `HIST_CACHE_FILE = 'hist_cache.json'` : Données historiques (2009–présent)
- `load_historical_data()` : Charge les données historiques. Priorité : 1. hist_cache.json  (pré-calculé, commitable sur GitHub) 2. dossier historique/ (parsing des CSV bruts, génère aussi hist_cache.json) 3. Aucune source disponible → retourne des dicts vides Retourne: global_yearly: {year: total_passages} counter_monthly: {'vf-ID': {year: {month: total}}}
- `name_to_id = {}` : Mapping nom de compteur → ID numérique (depuis localisation historique)
- `_ALIASES = {` : Alias courants dans les CSV historiques (noms de colonnes abrégés)
- `yearly_counters  = defaultdict(set)` : {year: set of counter IDs}
- `col_nb = 'nb_passages' if 'nb_passages' in first_line else 'nb_passage` : Format long : 2009 (nb_passage) et 2019-2025 (nb_passages)
- `with open(filepath, encoding='utf-8', errors='replace') as f:` : Format large : 2010-2018 (totaux journaliers, colonnes = noms des compteurs)
- `data_start = 2 if (len(headers) > 1 and not headers[1].strip()) else 1` : Détecter si la 2e colonne est vide (colonne heure) → décaler de 2
- `try:` : Sauvegarder le cache pour les prochaines exécutions sans historique/
- `_live_months = defaultdict(lambda: defaultdict(lambda: defaultdict(int` : Enregistrer les données récentes dans l'historique  hist_cache.json contient les fichiers annuels du portail (jusqu'à l'année précédente). Chaque jour, les mois entièrement compris dans la fenêtre y sont enregistrés, pour qu'une année ne disparaisse pas des graphiques le 1er janvier : - années « récentes » (commencées après le début de la fenêtre, ex. 2026) : tous leurs mois sont réécrits et leurs totaux recalculés depuis les données ; - années plus anciennes (totaux officiels du portail) : seuls les mois absents sont ajoutés (ex. décembre 2025 des capteurs photo/vidéo, pour la saison d'hiver 2025–26), sans modifier le total annuel publié par le portail.
- `_live_months = defaultdict(lambda: defaultdict(lambda: defaultdict(int` : inst → année → mois → total
- `continue` : mois partiellement hors de la fenêtre : inchangé
- `site_data = {` : Données de la page (data/site.json)  La page (index.html, assets/) est statique : genMap.py ne produit que les données, lues par assets/boot.js et assets/app.js (format : site_format.py).
- `def first_row_for(instance):` : Grouper par arrondissement (prendre le premier row disponible toutes directions confondues)
- `if len(directions) > 1 or directions == ['N/A']:` : Pas de direction affichée si plusieurs directions ou direction N/A (velo-full)
- `site_data['counters'] = []` : Un bloc de graphique par compteur (rendu par assets/boot.js) : [id, emplacement]
- `site_data['HOURLY_DAYS'] = HOURLY_DAYS` : Données des graphiques et regroupement des compteurs par arrondissement
- `max_day = datetime.fromisoformat(max(all_hours)[:10])` : Fenêtres ancrées sur la dernière donnée du compteur (comme le JS)
- `_all_quality = {**det_quality, **vf_quality}` : Compteurs remplacés : la Ville change parfois l'identifiant d'un compteur sans le déplacer (ex. Rue Verdun : ZLT24020668/669 jusqu'au 31 décembre 2025, puis 300041662/663 dès le 1er janvier 2026). L'ancien identifiant paraît alors inactif et son marqueur cache le nouveau sur la carte. Un compteur est considéré comme remplacé s'il est inactif (groupe C) et qu'un compteur actif aux mêmes coordonnées commence après sa dernière donnée. Les séries restent séparées et l'ancien reste dans les statistiques par arrondissement : il est seulement retiré de la carte et des listes de choix, et la fiche du nouveau le mentionne (assets/app.js, assets/boot.js).
- `counter_locations = {}` : Localisation des compteurs pour la carte
- `def _haversine_m(lat1, lon1, lat2, lon2):` : Croiser les trajets Bixi avec les compteurs pour valider les anomalies
- `st = os.stat('bixi.csv')` : bixi.csv ne change que lorsque BIXI publie un nouveau ZIP (fetch_data.sh ne le re-télécharge pas sinon) : repli sur un cache (taille+mtime du fichier + liste des compteurs) pour éviter de reparcourir ses ~9,5M lignes — et la boucle de proximité sur les 100+ compteurs — à chaque génération alors que le résultat serait identique.
- `date = datetime.fromtimestamp(int(row['STARTTIMEMS']) / 1000, tz=timez` : Jour de Montréal (et non UTC) : comparé aux totaux journaliers des compteurs
- `counter_daily_totals = defaultdict(lambda: defaultdict(int))` : Jours où les trajets Bixi dépassent le volume du compteur
- `bixi_years = bixi_stats.merge_live(bixi_stats.load_cache(), _bixi_live` : Statistiques BIXI par année : années passées depuis bixi_cache.json (bixi_stats.py), année du fichier bixi.csv (résumé calculé ou repris du cache ci-dessus).
- `_arr_cache = {y: c for y, c in bixi_stats.load_arr_cache().items() if ` : BIXI par arrondissement : 12 derniers mois disponibles. Années passées depuis bixi_arr_cache.json (bixi_stats.py), année de bixi.csv calculée ci-dessus.
- `site_data['historicalLiveYears'] = sorted(hist_live_years)` : Années dont le total vient des données récentes (tous les compteurs) ; les années antérieures viennent des fichiers du portail (capteurs au sol seulement)
- `_active_g = [i for i in data if all_quality.get(i, {}).get('group') in` : Vue globale : stats agrégées (compteurs groupes A + B)
- `_hier     = (datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d')` : "Hier" = jour civil d'avant aujourd'hui; si données trop récentes (aujourd'hui), on recule d'un jour supplémentaire pour éviter les journées partielles.
- `_arr_vols = defaultdict(int)` : Classement des arrondissements (7 derniers jours)

## `site_format.py`

```text
Format de data/site.json, partagé par genMap.py et les tests.

La page (index.html, assets/) est statique : genMap.py ne produit que ce
fichier de données, chargé par assets/boot.js puis lu par assets/app.js.
```

- `encode_hour_runs()` : Compacte des étiquettes horaires triées ('AAAA-MM-JJ HH:MM') en plages d'heures consécutives [[première étiquette, nombre d'heures], ...]. Calcul en heure « murale » (sans fuseau), comme expandHourRuns() dans assets/app.js : un saut d'heure (changement d'heure, donnée manquante) commence simplement une nouvelle plage.
- `decode_hour_runs()` : Inverse de encode_hour_runs.

## `test_data.py`

```text
Tests de validation : vérifie que les données publiées (data/site.json)
correspondent exactement aux données du fichier cyclistes.csv.
```

- `print("\n=== Chargement du CSV ===")` : 1. Charger le CSV (données horaires uniquement, 12 derniers mois)
- `with open(SITE_DATA_FILE, encoding='utf-8') as f:` : Même début de fenêtre que genMap.py (publié dans data/site.json) : recalculer « maintenant − 365 jours » ici décalerait la limite de quelques minutes et ferait différer la première journée dès qu'une heure pile passe entre les deux.
- `HOURLY_DAYS = 90` : doit correspondre à genMap.py
- `csv_data = defaultdict(lambda: defaultdict(list))` : csv_data[instance][direction] = [(label, volume), ...]
- `def combined_for_instance(inst):` : Construire les données combinées par instance (union des timestamps, somme des directions)
- `combined_for_instance()` : Retourne (labels, volumes, jours, volumes_jour) toutes directions confondues. L'horaire est limité aux HOURLY_DAYS derniers jours du compteur (comme genMap.py).
- `vf_instances = set()` : 1b. Recenser les instances velo-full (compteurs.csv, préfixe vf-)
- `print(f"\n=== Chargement de {SITE_DATA_FILE} ===")` : 2. Charger data/site.json
- `if encode_hour_runs(labels) != runs:` : Les plages doivent être maximales (encodage canonique, comme genMap.py)
- `combined = [` : Volumes combinés (somme de toutes les directions à chaque position)
- `known_instances = csv_instances | vf_instances` : Les instances publiées peuvent inclure des vf- (compteurs.csv) en plus de cyclistes.csv
- `n_dirs_csv  = len(csv_data[inst])` : Vérifier que le nombre de datasets correspond au nombre de directions
- `site_options = {c['value']: c['label'] for entries in site['countersBy` : Le menu est construit par assets/boot.js à partir de countersByArrondissement
- `if len(csv_data[inst]) == 1:` : La direction n'apparaît dans le label que pour les compteurs uni-directionnels
- `print("\n=== BIXI par arrondissement (12 derniers mois) ===")` : Les arrondissements supplémentaires viennent des boucles magnétiques (compteurs.csv) — c'est normal

## `test_site.py`

```text
Test de fumée de la page dans un vrai navigateur (Playwright + Chromium) :
la page statique charge data/site.json, s'affiche sans erreur JavaScript,
et chaque onglet s'ouvre.

    pip install playwright && python3 -m playwright install chromium
    python3 test_site.py

Variables d'environnement facultatives :
  CHROMIUM_PATH  exécutable Chromium à utiliser au lieu de celui de Playwright
  CDN_DIR        dossier node_modules contenant chart.js, servi à la place
                 du CDN (pour tester sans accès réseau ; la carte est dans
                 assets/vendor/carte/, son fond OpenFreeMap reste bloqué)
```

- `route_offline()` : Bloque les hôtes externes (Chart.js et les polices sont servis par le site lui-même, dans assets/vendor/ et fonts/).
- `successors = site.get('counterSuccessors', {})` : Les compteurs remplacés par un autre au même emplacement ne sont pas proposés
- `n_errors = len(errors)` : Méthodologie : plus un onglet de nav, mais un popup ouvert depuis le lien du bas de page.

## `test_site_format.py`

```text
Tests unitaires du format de data/site.json (site_format.py).

    python3 -m unittest test_site_format
```

- `labels = ['2026-03-08 00:00', '2026-03-08 01:00', '2026-03-08 03:00', ` : 8 mars 2026 : 02:00 n'existe pas à Montréal (absent des données)
- `labels = ['2026-11-01 00:00', '2026-11-01 01:00', '2026-11-01 02:00']` : 1er nov. 2026 : 01:00 se répète, mais les étiquettes sont dédoublonnées

## `test_site_values.py`

```text
Vérifie que chaque chiffre affiché par la page correspond aux données publiées.

Pour chaque page (Compteurs, Vue globale, Arrondissements, Vélo d'hiver, BIXI),
les valeurs sont recalculées ici, en Python, directement à partir de
data/site.json et selon la définition affichée à l'utilisateur — sans réutiliser
les calculs de assets/app.js — puis comparées au texte réellement affiché dans
le navigateur (Playwright). Seules les fonctions de mise en forme de la page
(dates en français) sont réutilisées pour construire les libellés attendus.

    pip install playwright && python3 -m playwright install chromium
    python3 test_site_values.py

Mêmes variables d'environnement facultatives que test_site.py (CHROMIUM_PATH, CDN_DIR).
```

- `MAX_TOLERATED_FAILURES = 2` : Mieux vaut publier chaque jour avec quelques compteurs en écart que de manquer des jours complets de publication pour un détail isolé. Un crash de la page (hard_check) reste bloquant peu importe ce seuil.
- `warn()` : Limite de méthode connue : signalée, mais ne bloque pas la publication.
- `hard_check()` : Comme check(), mais pour un plantage de la page : jamais toléré, même sous le seuil.
- `section()` : Résumé d'une section : nombre de vérifications et d'échecs.
- `js_fixed1()` : Number.prototype.toFixed(1) : arrondi à 0,5 près en s'éloignant de zéro, sur la valeur binaire exacte.
- `jround()` : Math.round de JavaScript (arrondi vers +∞ à .5), et non l'arrondi bancaire de Python.
- `nums()` : Nombres d'un texte formaté fr-CA (espaces fines insécables, virgule décimale).
- `weekday()` : 0 = lundi … 6 = dimanche.
- `counter_daily()` : Total quotidien d'un compteur, toutes directions (jours sans aucune donnée exclus).
- `counter_hourly()` : {étiquette horaire: total toutes directions} sur la fenêtre horaire.
- `def spec_counter_stats(inst, days):` : Spécifications (ce que chaque chiffre affiché est censé représenter)
- `spec_counter_stats()` : Statistiques du panneau Compteurs pour les `days` derniers jours du compteur : total, moyenne par jour de données, deux heures de pointe (≥ 3 h d'écart).
- `spec_winter()` : Statistiques de la saison d'hiver (déc.–mars) la plus récente terminée (à défaut, la saison en cours). season : saison imposée. La page choisit UNE saison pour tout le site, à partir de tous les compteurs (hiverSeason() de app.js), et l'applique à chaque compteur : l'explorateur par compteur doit donc recevoir la saison de l'ensemble, pas en recalculer une par compteur (un capteur installé après le dernier hiver terminé n'a que des jours de l'hiver en cours ; la page affiche alors « Pas assez de données hivernales »).
- `for inst in sorted(i for i in DAILY if i not in SITE.get('counterSucce` : Les compteurs remplacés par un autre au même emplacement n'ont plus de fiche : absents des listes et de la carte, leur lien ouvre la fiche du nouveau (DONNEES.md)
- `avgs = [num(part) for part in got['peak'].split('\n')[-1].split('≈')[1` : Deuxième ligne : « 8 h (≈ 21/h) · 17 h (≈ 23/h) » ; la moyenne suit « ≈ »
- `page.wait_for_function("() => { const l = document.getElementById('log` : L'afficheur roule jusqu'au total : on attend la fin de l'animation
- `check(f"[{key}] Heure de pointe",` : Typographie française : « 16 h–17 h » (espaces insécables)
- `live = {str(y) for y in SITE.get('historicalLiveYears', [])}` : Part photo/vidéo : années tirées des données récentes seulement (les totaux des années du portail ne comptent que les capteurs au sol)
- `test_arr_bixi()` : Sous-section BIXI de la page Arrondissements : chaque chiffre affiché.
- `meta = meta[2:]` : « ▲ +x % vs les 12 mois précédents »
- `ws = lambda t: ' '.join(t.split())` : le navigateur réduit les espaces multiples des noms BIXI
- `trend = {'boucle': defaultdict(int), 'fut': defaultdict(int)}` : Saisons : déc. (année précédente) + janv.–mars depuis l'historique ; la saison des cartes depuis les données quotidiennes (tous les compteurs, décembre compris)
- `options = page.evaluate("() => [...document.querySelectorAll('#hiverCo` : Explorer un compteur l'hiver : moyenne combinée puis chaque compteur
- `ws = spec_winter(dm, today, season=w['season'])` : même saison que la page pour tous les compteurs
- `page.evaluate("""() => { window.animateCount = (el, target) => {` : Les compteurs animés affichent la valeur finale immédiatement pour la lecture

## `test_sources.py`

```text
Audit des données publiées (data/site.json) contre les fichiers sources.

Chaque valeur est recalculée ici à partir des fichiers bruts, avec un code
indépendant de genMap.py, puis comparée à data/site.json. Quand la source fournit
ses propres agrégats (totaux journaliers, mensuels et annuels de la Ville), ils
servent de référence externe : nos totaux doivent y être identiques.

    python3 test_sources.py              # après fetch_data.sh et genMap.py
    python3 test_sources.py --profond    # + historique et BIXI des années passées,
                                         #   retéléchargés depuis les portails (long)

Les « avertissements » signalent des limites de méthode (ex. réseau de compteurs
différent d'une année à l'autre) : ils ne bloquent pas la publication.
```

- `check()` : Une vérification ; `quiet` : n'affiche que les échecs (vérifications en série).
- `print("\n=== 1. Source cyclistes.csv (détecteurs SUM de la Ville) ==="` : 1. Détecteurs SUM (cyclistes.csv)
- `lane_hours = Counter()` : (instance, direction, voie, heure) → nb de lignes
- `lane_h_day = defaultdict(int)` : (instance, direction, voie, jour) → somme des heures
- `ville_d = defaultdict(int)` : (instance, direction, voie, jour) → total publié
- `ville_m = {}` : (instance, direction, voie, mois) → total publié
- `sum_hourly = defaultdict(lambda: defaultdict(int))` : instance → heure → total (fenêtre)
- `sum_meta = defaultdict(set)` : instance → {(lat, lng, arrondissement, rue_1, rue_2)}
- `a, p = r['agg_code'], re.sub(r'[+-]\d{2}$', '', r['periode'].strip())` : Ancien format (cyclistes.csv de repli) : fuseau horaire en suffixe, ex. « -05 »
- `moved = {i: sorted(m) for i, m in sum_meta.items() if spread_m({(x[0],` : L'orthographe des rues varie d'un fichier à l'autre : seul un déplacement compte
- `print("\n=== 2. Source compteurs.csv (capteurs au sol, quarts d'heure)` : 2. Capteurs au sol (compteurs.csv)
- `eco_hour = defaultdict(lambda: defaultdict(int))` : id → 'AAAA-MM-JJ HH:00' → total
- `eco_daily, eco_hourly, excluded = {}, {}, Counter()` : Recalcul indépendant : un jour n'est retenu que s'il compte ≥ 12 heures de données (le portail publie parfois des journées partielles), heures ≥ début de la fenêtre.
- `print("\n=== 3. Détecteurs SUM : données publiées contre les totaux de` : 3. Détecteurs SUM : site.json contre les agrégats officiels de la Ville
- `if d > first_day:` : le 1er jour de la fenêtre est partiel
- `by_m = defaultdict(int)` : Mois entièrement dans la fenêtre et terminés
- `print("\n=== 4. Profils horaires, localisations et fenêtre ===")` : 4. Profils horaires, localisations, fenêtre
- `print("\n=== 5. Statut des compteurs, lacunes et anomalies ===")` : 5. Statut des compteurs, lacunes, anomalies
- `gen_candidates = [GEN_UTC, GEN_UTC.replace(tzinfo=timezone.utc).astime` : Heure locale de la génération : UTC (GitHub Actions) ou Montréal (poste local)
- `live_months = defaultdict(lambda: defaultdict(lambda: defaultdict(int)` : Mois entièrement compris dans la fenêtre, recalculés depuis les sources (1er jour partiel exclu)
- `prev_path = os.environ.get('HIST_CACHE_PRECEDENT')` : Cache du dernier commit : référence pour vérifier qu'aucune donnée n'est perdue ni modifiée
- `old_bad = [b for b in bad if b[0] < shift(GEN_DATE, -12)]` : Les jours les plus récents sont encore révisés par Open-Meteo
- `import unicodedata` : BIXI par arrondissement : recompté ici, ligne par ligne, avec la colonne d'arrondissement de BIXI (polygones des districts si elle est vide)
- `arr_daily = defaultdict(Counter)` : arrondissement → jour → départs
- `arr_st = defaultdict(Counter)` : (mois, arrondissement) → station
- `BA = SITE.get('bixiArr') or {}` : Fenêtre de 12 mois : bixi.csv recompté + années passées du cache (auditées par --profond)
- `if PROFOND:` : 10. Audit profond (--profond) : années passées retéléchargées
- `if y not in eco_urls or y in LIVE:` : années récentes : tous les compteurs, pas seulement le portail
- `import tempfile` : BIXI : années complètes (bixi_cache.json) recomptées depuis les ZIP officiels. BIXI_ANNEES=2024,2025 limite le téléchargement (plusieurs centaines de Mo par année).
- `urls = bixi_stats.find_zip_urls()` : découverte des liens seulement

## `update.sh`

- `if [ -d "$WORK_DIR/.git" ]; then` : Cloner ou mettre à jour le dépôt
- `chmod +x fetch_data.sh` : Télécharger les données (logique partagée avec le workflow GitHub Actions)
- `if [ "$CSV_CHANGED" = false ] && [ "$BIXI_CHANGED" = false ] && [ "$CO` : Rien de nouveau → on arrête
- `if [ -f version.txt ]; then` : Incrémenter la version (patch) — avant la génération, affichée par la page
- `echo "$LOG Historique BIXI..."` : Générer les données (data/site.json ; la page elle-même est statique)
- `[ -f velo_meta_cache.json ] && git add velo_meta_cache.json` : Persister le cache de géocodage Nominatim si de nouveaux compteurs ont été ajoutés
- `PUSHED=false` : Retry push (jusqu'à 3 tentatives) pour absorber les erreurs serveur GitHub transitoires
