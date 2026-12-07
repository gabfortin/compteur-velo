# Repères dans le code

Le code publié (HTML, CSS, JS, SVG) n'a pas de commentaires : tout ce qui est
servi se lit dans le code source (règle du 5 décembre 2026, voir
`~/Developer/CLAUDE.md`). Les explications qui étaient en commentaires sont
ici, par fichier ; chacune est rattachée à la ligne de code qu'elle précédait
(entre accents graves). Les fichiers communs sont expliqués dans
`outils/communs/CODE.md`.

## `assets/app.js`

- `const allChartData = {};   // horaire, HOURLY_DAYS derniers jours` : Compteurs Vélo Montréal — logique de la page.
- `const allChartData = {};   // horaire, HOURLY_DAYS derniers jours` : Ce fichier est statique : il n'est plus généré par genMap.py. Les données
- `const allChartData = {};   // horaire, HOURLY_DAYS derniers jours` : (data/site.json) sont chargées par assets/boot.js, qui les expose dans
- `const allChartData = {};   // horaire, HOURLY_DAYS derniers jours` : window.SITE_DATA puis charge ce script.
- `const allChartData = {};` : horaire, HOURLY_DAYS derniers jours
- `const allDailyData = {};` : totaux journaliers, fenêtre complète
- `const hourProfile  = {};` : {période: [24 totaux par heure]} pour périodes > HOURLY_DAYS
- `let hashSyncEnabled = false;` : Désactivé jusqu'à ce que la restauration initiale depuis l'URL soit réglée,
- `let hashSyncEnabled = false;` : pour que la sélection du compteur par défaut n'écrase pas un lien partagé.
- `function expandHourRuns(runs) {` : Les étiquettes horaires sont stockées en plages d'heures consécutives
- `function expandHourRuns(runs) {` : ([première étiquette, nombre d'heures]) pour alléger le fichier.
- `const counterSuccessors = SITE_DATA.counterSuccessors || {};` : Compteurs remplacés par un nouvel identifiant au même emplacement ({ancien: nouveau},
- `const counterSuccessors = SITE_DATA.counterSuccessors || {};` : calculé par genMap.py). L'ancien reste dans les données (statistiques par
- `const counterSuccessors = SITE_DATA.counterSuccessors || {};` : arrondissement, liens partagés) mais n'apparaît plus sur la carte ni dans les
- `const counterSuccessors = SITE_DATA.counterSuccessors || {};` : listes de choix : son marqueur rouge cachait le nouveau compteur, actif.
- `const pickerCounters = arr => (countersByArrondissement[arr] || []).fi` : Compteurs proposés dans les listes de choix d'un arrondissement
- `const CITY_FUNDING_GAP_SOURCE = {` : Coupure de financement municipal (printemps 2026) : la Ville a cessé de financer
- `const CITY_FUNDING_GAP_SOURCE = {` : le traitement des données Éco-Compteur, et certains compteurs n'ont transmis aucune
- `const CITY_FUNDING_GAP_SOURCE = {` : donnée valide pendant plusieurs semaines (reprise début mai 2026). Plages vérifiées
- `const CITY_FUNDING_GAP_SOURCE = {` : compteur par compteur à partir des données journalières (trou commençant entre
- `const CITY_FUNDING_GAP_SOURCE = {` : janvier et avril 2026, avec reprise en mai 2026) — ne touche pas tout le réseau.
- `const COMPTEUR_BRISE = new Set(['vf-100007390']);` : Compteurs signalés comme brisés par le fabricant (Éco-Compteur) : leurs données ne
- `const COMPTEUR_BRISE = new Set(['vf-100007390']);` : sont pas fiables et l'achalandage réel est probablement plus élevé que celui affiché.
- `const COMPTEUR_BRISE = new Set(['vf-100007390']);` : Information transmise directement par Éco-Compteur (pas une source publique).
- `if (days > HOURLY_DAYS) return buildDailyData(instance, days);` : Au-delà de HOURLY_DAYS, seules les données journalières existent
- `if (days > HOURLY_DAYS) return buildDailyData(instance, days);` : (la vue timeline est alors désactivée).
- `const instMax = getMaxDate(allLabels) || globalMaxDate;` : Ancrer la fenêtre sur la date max propre à ce compteur,
- `const instMax = getMaxDate(allLabels) || globalMaxDate;` : pour éviter qu'un écart de fraîcheur entre sources (ex. det- vs vf-)
- `const instMax = getMaxDate(allLabels) || globalMaxDate;` : ne décale la fenêtre vers une période sans données.
- `if (days === 7 && instMax) {` : Pour la vue 7 jours, générer la grille horaire complète et remplir
- `if (days === 7 && instMax) {` : les heures manquantes avec null (les jours sans données apparaissent comme des gaps)
- `if (days === 7 && instMax) {` : Pour la vue 7 jours, générer tous les jours du calendrier
- `if (days === 7 && instMax) {` : (les jours sans données apparaissent comme des barres à 0, potentiellement en rouge)
- `function daysWithData(instance, days) {` : Jours avec des données parmi les `days` derniers jours du compteur
- `let uniqueDays;` : Moyenne sur les jours où le compteur a transmis : la vue 7 jours complète les
- `let uniqueDays;` : heures manquantes par des zéros pour le graphique, qui ne doivent pas compter.
- `[instance, combinedInstance].filter(Boolean).forEach(inst => {` : Données journalières seulement : profil horaire précalculé
- `const fmtHeure = p => parseInt(p[0], 10) + '\u00a0h';` : Typographie française : « 8 h » (espace insécable), chaque moyenne à côté de son heure.
- `const anomalies = (!combinedInstance && typeof anomalyDays !== 'undefi` : Visualisation des données manquantes
- `const anomalies = (!combinedInstance && typeof anomalyDays !== 'undefi` : Désactivé en mode combiné (les anomalies n'appartiennent qu'au compteur principal)
- `const fundingGap = !combinedInstance && CITY_FUNDING_GAP[id];` : Coupure de financement municipal (printemps 2026)
- `const fundingGap = !combinedInstance && CITY_FUNDING_GAP[id];` : Compteur concerné et plage connues (voir CITY_FUNDING_GAP) : on grise la
- `const fundingGap = !combinedInstance && CITY_FUNDING_GAP[id];` : période même si elle n'a pas été détectée comme anomalie statistique.
- `if (!combinedInstance && isDaily && missingDaySet.size) {` : Barres fantômes (vue par jour) — dataset réel pour que le hover fonctionne
- `const hourlyMulti = !isDaily && currentPeriod !== 0` : Vue horaire sur plusieurs jours : une étiquette par jour (à minuit)
- `const hourlyMulti = !isDaily && currentPeriod !== 0` : et une ligne sans points, plus lisible ; les points restent au survol.
- `if (!isDaily && missingDaySet.size) {` : Points rouges sur les jours suspects (vue dans le temps)
- `if (hourlyMulti && label.slice(11, 13) !== '00') return null;` : null masque l'étiquette et sa ligne de grille
- `function updatePredecessorNote(instance) {` : Fiche d'un compteur qui a pris la relève d'un autre au même emplacement : on le
- `function updatePredecessorNote(instance) {` : signale, avec les totaux annuels de l'ancien (séries gardées séparées, non additionnées).
- `combinedInstance = null;` : Reset combine state on counter switch
- `if (hashSyncEnabled && currentView === 'main') {` : Lien partagé ── tant qu'on est sur l'onglet Compteurs, l'ancre de l'URL
- `if (hashSyncEnabled && currentView === 'main') {` : suit le compteur affiché (voir aussi le bouton #btnShareCounter).
- `const EXCLUDED_COMBINE_PAIRS = new Set([` : Paires exclues du dropdown "Combiner avec" : capteurs non-complémentaires
- `const EXCLUDED_COMBINE_PAIRS = new Set([` : (rues différentes, doublons, Eco-Display, etc.). Déclaré avant l'IIFE
- `const EXCLUDED_COMBINE_PAIRS = new Set([` : ci-dessous, qui sélectionne le compteur par défaut et appelle selectCounter()
- `const EXCLUDED_COMBINE_PAIRS = new Set([` : > populateCombineSelect(), lequel référence cette constante.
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
- `const arrOk = id => {` : Un compteur n'est éligible que si son arrondissement se résout
- `const arrOk = id => {` : correctement dans countersByArrondissement (sinon le remplissage du
- `const arrOk = id => {` : menu mobile plus bas échoue) — ex. vu après coup, ce qui causait un
- `const arrOk = id => {` : échec de chargement aléatoire selon le compteur tiré au hasard.
- `const healthyCounters = Object.keys(counterLocations).filter(id =>` : Compteur affiché par défaut au chargement : choisi au hasard parmi la
- `const healthyCounters = Object.keys(counterLocations).filter(id =>` : moitié des compteurs admissibles (actifs, sans problème récent) qui ont
- `const healthyCounters = Object.keys(counterLocations).filter(id =>` : le plus de passages, pour éviter de tomber sur un compteur peu fréquenté.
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
- `const liveYears = new Set((SITE_DATA.historicalLiveYears || []).map(St` : Part des capteurs photo/vidéo dans les années tirées des données récentes ; les
- `const liveYears = new Set((SITE_DATA.historicalLiveYears || []).map(St` : totaux des années antérieures (fichiers du portail) ne comptent que les capteurs au sol
- `let _hiverSeason;` : Saison retenue pour les statistiques d'hiver : la plus récente terminée (à défaut,
- `let _hiverSeason;` : celle en cours). La fenêtre de 12 mois peut contenir deux hivers (ex. en décembre) :
- `let _hiverSeason;` : on ne les additionne jamais.
- `if (shown) {` : La saison des cartes vient des données quotidiennes (tous les compteurs, décembre
- `if (shown) {` : compris) : l'historique ne contient pas les capteurs photo/vidéo avant l'année en cours.
- `const y0 = stats.season ? parseInt(stats.season.slice(0, 4), 10) : nul` : Saison « AAAA–AA » : décembre AAAA à mars AAAA+1 ; on signale une couverture partielle
- `total: stats.coldestRidden ? stats.coldestRidden.tmin.toFixed(1) + "°C` : Minimum de la journée (souvent la nuit) : étiqueté, avec le maximum pour contexte
- `renderHiverCounterWarning(instance, hiverWeekdaysOnly ? computeWinterS` : L'avertissement par compteur porte sur la disponibilité des données, pas sur le
- `renderHiverCounterWarning(instance, hiverWeekdaysOnly ? computeWinterS` : sous-ensemble de jours choisi : toujours basé sur la semaine complète.
- `function computeBixiWinterSeasons() {` : BIXI l'hiver (introduit en 2023)
- `const maxSeason = Math.max(...keys.map(k => seasons[k]));` : Saisons antérieures au service hivernal (quelques trajets isolés) : exclues
- `const maxSeason = Math.max(...keys.map(k => seasons[k]));` : de la moyenne, sinon ces mois quasi vides la tirent vers le bas.
- `function arrCounterDaily(inst) {` : Total quotidien d'un compteur (null si aucune direction n'a de donnée)
- `const expected = (id, d) => {` : Un compteur est attendu un jour donné s'il a transmis dans les 7 jours avant ou après
- `const expected = (id, d) => {` : (les compteurs retirés l'hiver ne rendent donc pas tous les jours d'hiver incomplets)
- `const anom = typeof anomalyDays !== "undefined" && anomalyDays[id] && ` : Jour comparable : chaque compteur attendu a transmis, sans anomalie, et ce
- `const anom = typeof anomalyDays !== "undefined" && anomalyDays[id] && ` : n'est ni sa première ni sa dernière journée (souvent incomplètes)
- `(COMPTEUR_BRISE.has(c.id) ? "<span class=\"arr-broken\" title=\"Compte` : Pastille « brisé » dans le nom, pas dans .arr-vol : test_site_values.py lit .arr-vol
- `(COMPTEUR_BRISE.has(c.id) ? "<span class=\"arr-broken\" title=\"Compte` : et attend exactement « inactif » ou un nombre.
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
- `function syncUrlHash(hash) {` : Met à jour l'ancre de l'URL sans déclencher le défilement natif du navigateur
- `function syncUrlHash(hash) {` : vers un élément du même id (les compteurs ont des éléments portant leur
- `function syncUrlHash(hash) {` : identifiant comme id) — contrairement à une affectation directe à location.hash.
- `document.getElementById('apropos-methodo').addEventListener('click', e` : Lien Méthodologie de la modale « À propos » : apropos.js ferme la modale
- `document.getElementById('apropos-methodo').addEventListener('click', e` : (data-ferme-apropos), on ouvre ensuite la Méthodologie.
- `if (isMain && map) setTimeout(() => map.invalidateSize(), 0);` : La carte Leaflet peut avoir été (re)dimensionnée pendant qu'elle était masquée
- `if (isMain && map) setTimeout(() => map.invalidateSize(), 0);` : (ex. arrivée directe sur un autre onglet via l'URL) — recalculer sa taille.
- `const curHash = (location.hash || '').replace(/^#/, '');` : URL par onglet ── chaque vue a sa propre ancre (#global, #hiver, …),
- `const curHash = (location.hash || '').replace(/^#/, '');` : ce qui permet de la partager ou de revenir en arrière avec le bouton précédent.
- `const curHash = (location.hash || '').replace(/^#/, '');` : Sur l'onglet Compteurs, on conserve l'ancre si c'est déjà un identifiant de
- `const curHash = (location.hash || '').replace(/^#/, '');` : sinon (arrivée depuis un autre onglet) on repart d'une URL propre.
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

- `(function () {` : Démarrage de la page : charge data/site.json (généré chaque jour par
- `(function () {` : genMap.py), construit les parties de la page qui dépendent des données
- `(function () {` : (listes de compteurs, blocs de graphiques, pied de page), puis charge
- `(function () {` : assets/app.js, qui lit les données dans window.SITE_DATA.
- `ld.classList.add('ch-erreur');` : l'animation s'arrête, le message reste
- `const desktop = document.getElementById('counterSelectDesktop');` : Liste des compteurs (ordinateur) : un groupe par arrondissement
- `byArr[name].filter(c => !(data.counterSuccessors || {})[c.value])` : Sans les compteurs remplacés par un autre au même emplacement (genMap.py)
- `const arrSelect = document.getElementById('arrondissementSelect');` : Liste des arrondissements (mobile)
- `const typeUrl = 'https://donnees.montreal.ca/dataset/cyclistes';` : Un bloc (titre + canevas) par compteur, à la suite de #noDataMsg
- `const m = /^(\d{4})-(\d{2})-(\d{2}) à (\d{2}):(\d{2})$/.exec(data.gene` : Fraîcheur des données sous chaque grand titre (DESIGN-PAGES.md, point vert).
- `const m = /^(\d{4})-(\d{2})-(\d{2}) à (\d{2}):(\d{2})$/.exec(data.gene` : generatedAt est en UTC (« AAAA-MM-JJ à HH:MM ») : affiché à l'heure de Montréal.
- `function afficheurLogo(hier) {` : Afficheur du logo (#logo-accueil) : total des passages d'hier, tous les compteurs. C'est le chiffre de
- `function afficheurLogo(hier) {` : la carte « Hier » de la Vue globale (globalStats.yesterday, calculé par genMap.py et vérifié par
- `function afficheurLogo(hier) {` : test_sources.py). Une case par chiffre, comme l'afficheur de l'écran d'attente ; les chiffres roulent
- `function afficheurLogo(hier) {` : jusqu'au total quand l'écran d'attente s'en va (pas d'animation si l'appareil demande moins de mouvement).
- `const ecran = document.getElementById('loading-screen');` : Attendre la fin de l'écran d'attente (retiré par app.js), sinon l'animation se jouerait dessous
- `setTimeout(go, 20000);` : même repli que l'écran d'attente
- `const dataReady = fetch('data/site.json', { cache: 'no-cache' }).then(` : no-cache : le navigateur revalide le fichier à chaque visite (réponse 304
- `const dataReady = fetch('data/site.json', { cache: 'no-cache' }).then(` : si rien n'a changé) pour toujours afficher les données du jour.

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
- `@media (min-width: 768px) {` : Le même traitement sur tout le site (Vue globale, Arrondissements, Hiver, BIXI)
- `@media (min-width: 768px) {` : Barre : sur ordinateur, le body a 20 px de marge intérieure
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
- `(function () {` : Repli : ne jamais laisser l'écran de chargement bloquer la page (ex. erreur JS).
- `(function () {` : Les données arrivent après l'événement « load » (fetch) : on retire l'écran
- `(function () {` : sur une erreur JS ou, au pire, après 20 s.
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
