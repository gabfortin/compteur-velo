(function () {
    const PV = {
        '2022-06-08': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_PV_ORDI_2022-06-08_09h00_FR.pdf',
        '2024-05-08': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_PV_ORDI_2024-05-08_09h00_FR.pdf',
        '2025-03-12': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_PV_ORDI_2025-03-12_09h00_FR.pdf',
        '2025-09-17': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_PV_ORDI_2025-09-17_09h00_FR.pdf'
    };
    const ODJ = {
        '2022-06-08': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_ODJ_ADOPTE_ORDI_2022-06-08_09h00_FR.pdf',
        '2024-05-08': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_ODJ_ADOPTE_ORDI_2024-05-08_09h00_FR.pdf',
        '2025-03-12': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_ODJ_ADOPTE_ORDI_2025-03-12_09h00_FR.pdf',
        '2025-09-17': 'https://ville.montreal.qc.ca/documents/Adi_Public/CE/CE_ODJ_ADOPTE_ORDI_2025-09-17_09h00_FR.pdf'
    };
    const PAGE_PROJET = 'https://montreal.ca/articles/le-boulevard-henri-bourassa-un-corridor-de-mobilite-durable-69003';
    const COMMUNIQUE = 'https://montreal.ca/communiques-de-presse/mise-en-service-officielle-du-premier-segment-du-corridor-de-mobilite-durable-henri-bourassa';
    const PAGE_SAINT_LAURENT = 'https://montreal.ca/articles/projet-henri-bourassa-28944';

    const TRONCONS = [
        { id: 'mw-laj', couleur: '#1DB860', pointille: false, nom: 'Avenue Marcelin-Wilson → rue Lajeunesse', etat: 'Aménagé en 2024', detail: 'Mise en service annoncée le 17 décembre 2024 ; marquage permanent, plantations et mobilier ajoutés ensuite.' },
        { id: 'laj-sf', couleur: '#29ABE2', pointille: false, nom: 'Rue Lajeunesse → rue De Saint-Firmin', etat: 'Ouvert fin 2026', detail: 'Conduites d’eau et d’égout refaites en 2025, corridor aménagé en 2026 et ouvert depuis la fin de 2026. La page de la Ville indique une fin des travaux au printemps 2027. 2,2 km.' },
        { id: 'sf-rec', couleur: '#8B5CF6', pointille: false, nom: 'Rue De Saint-Firmin → avenue des Récollets', etat: 'Aménagé en 2025', detail: 'Voies du REV et du SRB aménagées en 2025.' }
    ];

    const SITES = [
        { cle: 'loblaws', nom: 'Henri-Bourassa / Loblaws', ids: ['vf-300064654'], troncon: 'mw-laj', couleur: '#1DB860' },
        { cle: 'tanguay', nom: 'Henri-Bourassa / Tanguay', ids: ['vf-300061935'], troncon: 'mw-laj', couleur: '#14b8a6' },
        { cle: 'stdenis', nom: 'Henri-Bourassa & Saint-Denis', ids: ['det-01282-01', 'det-01282-02'], troncon: 'mw-laj', couleur: '#29ABE2' },
        { cle: 'stdenis-nord', nom: 'Henri Bourassa / St Denis - Nord', ids: ['vf-300059546'], troncon: 'mw-laj', couleur: '#6366f1',
          note: 'Même carrefour que le précédent ; le nom donné par la Ville indique le côté nord seulement.' },
        { cle: 'stvital', nom: 'Henri-Bourassa & Saint-Vital', ids: ['det-08888-01', 'det-08888-02'], troncon: 'sf-rec', couleur: '#a3c400' }
    ];

    const COUTS = [
        {
            troncon: 'mw-laj', titre: 'Avenue Marcelin-Wilson → rue Lajeunesse', lieu: 'Corridor Henri-Bourassa · Montréal',
            nature: 'Prix de soumission avant taxes et contingences', colonne: 'Tâche',
            lignes: [
                ['Pavage de la chaussée', 6.07], ['Refuges pour piétons aux intersections', 4.39],
                ['Maintien de la circulation pendant les travaux', 2.24], ['Feux de circulation', 1.80],
                ['Fosses de plantation et végétalisation', 1.09], ['Construction et déplacement de puisards', 0.95],
                ['Fibre optique', 0.81], ['Marquage et signalisation des voies réservées aux bus', 0.71],
                ['Reconstruction ponctuelle des trottoirs', 0.63], ['Marquage et signalisation des voies générales', 0.33],
                ['Excavation, remblais et gestion des sols', 0.25], ['Dalles de béton pour les abribus', 0.02]
            ],
            total: null,
            notes: ['Travaux de la STM et travaux partagés avec la Ville.',
                    'Ventilation tirée de l’annexe de l’entente Ville–STM, page 558 du PDF du dossier.'],
            seance: '2024-05-08', seanceTexte: '8 mai 2024', dossier: '1247231003', resolution: 'CE24 0712', page: 12,
            decision: 'approuver l’entente entre la Société de transport de Montréal (STM) et la Ville portant sur la réalisation des travaux d’implantation d’une voie réservée pour autobus dans le cadre du projet de corridor de mobilité durable Henri-Bourassa entre la rue Lajeunesse et l’avenue Marcelin-Wilson.',
            contexte: {
                resolution: 'CE24 0700', dossier: '1247231017', page: 7,
                texte: 'Le contrat de construction lui-même (Pavages Métropolitain inc. : 29 744 671,88 $ taxes incluses, plus 4 461 700,78 $ de contingences et 2 908 867,50 $ d’incidences) couvre aussi un REV sur la rue Jean-Talon et la réfection de quais sur la rue Berri : il ne peut pas être attribué en entier à Henri-Bourassa.'
            }
        },
        {
            troncon: 'laj-sf', titre: 'Rue Lajeunesse → rue De Saint-Firmin', lieu: 'Corridor Henri-Bourassa · Montréal',
            nature: 'Montants autorisés · taxes, contingences et incidences comprises', colonne: 'Enveloppe budgétaire',
            lignes: [
                ['Travaux liés au service rapide par bus (SRB)', 5.42], ['Réseau électrique souterrain (CSEM)', 7.12],
                ['Urbanisme et mobilité', 16.30], ['Autres enveloppes d’infrastructures routières', 1.89], ['BIXI', 0.18]
            ],
            total: 30.90,
            notes: ['Le contrat est libellé « Lajeunesse → avenue Hamelin ».', 'Le dossier ne chiffre pas séparément les pistes cyclables.',
                    'Section « Aspects financiers », page 486 du PDF du dossier.'],
            seance: '2025-09-17', seanceTexte: '17 septembre 2025', dossier: '1257231055', resolution: 'CE25 1681', page: 10,
            decision: 'accorder à Environnement Routier NRJ inc. un contrat pour des travaux de voirie, d’éclairage et de feux de circulation ainsi que des utilités publiques, dans le boulevard Henri-Bourassa, entre la rue Lajeunesse et l’avenue Hamelin : 23 710 144,50 $, taxes incluses, plus 3 556 521,68 $ de contingences et 3 638 332,72 $ d’incidences.'
        },
        {
            troncon: 'sf-rec', titre: 'Rue De Saint-Firmin → avenue des Récollets', lieu: 'Corridor Henri-Bourassa · Montréal',
            nature: 'Montants autorisés · taxes, contingences et incidences comprises', colonne: 'Enveloppe budgétaire',
            lignes: [
                ['Travaux liés au service rapide par bus (SRB)', 4.97], ['Aqueduc, égouts et branchements en plomb', 4.61],
                ['Réseau électrique souterrain (CSEM)', 2.59], ['Urbanisme et mobilité', 23.05],
                ['Autres enveloppes d’infrastructures routières', 2.17]
            ],
            total: 37.38,
            notes: ['Le contrat couvre aussi des travaux souterrains hors de ce tronçon : la résolution le décrit « de la rue Lajeunesse au boulevard Pie-IX ».',
                    'Le dossier ne chiffre pas séparément les pistes cyclables.', 'Section « Aspects financiers », pages 8 et 9 du sommaire décisionnel.'],
            seance: '2025-03-12', seanceTexte: '12 mars 2025', dossier: '1247231081', resolution: 'CE25 0372', page: 7,
            decision: 'accorder à Roxboro Excavation inc. le contrat pour des travaux d’implantation d’un réseau express vélo (REV) et d’un service rapide par bus (SRB), comprenant des travaux d’égout, de conduite d’eau, de voirie, d’éclairage, de feux de circulation et d’utilités publiques (CSEM) dans le boulevard Henri-Bourassa, de la rue Lajeunesse au boulevard Pie-IX : 29 895 000 $, taxes incluses, plus 4 484 250 $ de contingences et 3 001 276,94 $ d’incidences.'
        },
        {
            troncon: null, titre: 'Boulevard Pitfield → avenue Félix-Leclerc', lieu: 'Boulevard Henri-Bourassa · Saint-Laurent · hors REV',
            nature: 'Montants autorisés, taxes incluses · tronçon de 1,5 km', colonne: 'Enveloppe budgétaire',
            lignes: [
                ['Programme d’aménagement des rues du réseau artériel', 31.34], ['Enveloppe du programme de pistes cyclables', 1.24],
                ['Service de l’eau (réseaux principal et secondaire)', 2.72], ['Réseau électrique souterrain (CSEM)', 3.72],
                ['Travaux remboursables par Bell', 0.56]
            ],
            total: 39.58,
            compris: [['Surface', 'Chaussée, trottoirs, refuges piétons, voies cyclables, quais d’autobus, feux, éclairage et verdissement.'],
                      ['Sous-sol', 'Eau potable, chambres de vannes, réseaux de la CSEM et de Bell.']],
            notes: ['Contrat de 30,93 M$ + contingences de 3,92 M$ + incidences de 4,72 M$.',
                    'Ce tronçon ne fait pas partie du REV : des voies cyclables unidirectionnelles à mi-niveau, avec 3 voies de circulation par direction.'],
            seance: '2022-06-08', seanceTexte: '8 juin 2022', dossier: '1227231034', resolution: 'CE22 1033', page: 21,
            decision: 'accorder à Aménagement De Sousa - 4042077 Canada inc. le contrat pour des travaux de conduite d’eau principale et secondaire, de voirie, d’éclairage, de feux de circulation et d’utilités publiques (CSEM, Bell) dans le boulevard Henri-Bourassa du boulevard Pitfield à l’avenue Félix-Leclerc : 30 929 025,79 $, taxes incluses, plus 3 924 567,15 $ de contingences et 4 721 526,61 $ d’incidences, et un budget de revenus de 555 568,99 $ pour les travaux remboursables par Bell.',
            fiche: PAGE_SAINT_LAURENT
        }
    ];

    const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    const JOURS_COURTS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    const nf = n => Math.round(n).toLocaleString('fr-CA');
    const md = n => n.toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M$';
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const dateLongue = d => new Date(d + 'T12:00:00').toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' });
    const jourSemaine = d => new Date(d + 'T12:00:00').getDay();
    const moisLabel = m => MOIS[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4);
    const ajouterJours = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
    const sombre = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
    const charts = {};

    function themeCharts() {
        if (typeof Chart === 'undefined') return;
        Chart.defaults.font.family = "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        Chart.defaults.color = sombre() ? '#9fb0a7' : '#666';
        Chart.defaults.borderColor = sombre() ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)';
        Object.values(charts).forEach(c => c && c.update('none'));
    }

    function seriesCompteur(data, id) {
        const d = data.allDailyData[id];
        const m = new Map();
        if (!d) return m;
        d.labels.forEach((l, i) => {
            let t = 0, present = false;
            d.data.forEach(arr => { if (arr[i] != null) { t += arr[i]; present = true; } });
            if (present) m.set(l.slice(0, 10), t);
        });
        return m;
    }

    function calculerSite(data, site) {
        const parCompteur = site.ids.map(id => seriesCompteur(data, id));
        const dates = [...parCompteur[0].keys()].filter(d => parCompteur.every(m => m.has(d))).sort();
        const tous = dates.map(d => [d, parCompteur.reduce((s, m) => s + m.get(d), 0)]);
        const debut = tous.findIndex(([, t]) => t > 0);
        const jours = debut < 0 ? [] : tous.slice(debut);
        const avantService = debut < 0 ? tous.length : debut;
        const zeros = jours.filter(([, t]) => t === 0).length;
        const moy = arr => arr.length ? arr.reduce((s, [, t]) => s + t, 0) / arr.length : null;
        const n = jours.length;
        const dernier = n ? jours[n - 1][0] : null;
        const debut30 = dernier ? ajouterJours(dernier, -29) : null;
        const parMois = {}, parJour = [[], [], [], [], [], [], []];
        jours.forEach(([d, t]) => {
            const m = d.slice(0, 7);
            (parMois[m] = parMois[m] || []).push([d, t]);
            parJour[(jourSemaine(d) + 6) % 7].push([d, t]);
        });
        const record = jours.reduce((r, x) => (!r || x[1] > r[1]) ? x : r, null);
        return {
            site, jours, zeros, avantService, n,
            premier: n ? jours[0][0] : null, dernier,
            moyenne: moy(jours),
            semaine: moy(jours.filter(([d]) => { const j = jourSemaine(d); return j >= 1 && j <= 5; })),
            finSemaine: moy(jours.filter(([d]) => { const j = jourSemaine(d); return j === 0 || j === 6; })),
            trente: moy(jours.filter(([d]) => d >= debut30)),
            nTrente: jours.filter(([d]) => d >= debut30).length,
            record,
            mois: Object.fromEntries(Object.entries(parMois).map(([m, arr]) => [m, { moy: moy(arr), n: arr.length }])),
            jourSemaine: parJour.map(arr => ({ moy: moy(arr), n: arr.length }))
        };
    }

    function rendreTroncons() {
        document.getElementById('hb-troncons').innerHTML = TRONCONS.map(t => {
            const sites = SITES.filter(s => s.troncon === t.id).map(s => esc(s.nom));
            return `<li><span class="hb-etat hb-etat-${t.etat === 'En travaux' ? 'travaux' : 'fait'}">${esc(t.etat)}</span>` +
                `<strong>${esc(t.nom)}</strong><span class="hb-troncon-detail">${esc(t.detail)}</span>` +
                `<span class="hb-troncon-compteurs">${sites.length ? 'Compteurs : ' + sites.join(', ') : 'Aucun compteur retenu sur ce tronçon'}</span></li>`;
        }).join('');
    }

    function rendreCartes(resultats) {
        document.getElementById('hb-cartes').innerHTML = resultats.map(r => {
            const s = r.site;
            const t = TRONCONS.find(x => x.id === s.troncon);
            const type = s.ids[0].startsWith('vf-') ? 'Capteur au sol' : 'Capteur photo/vidéo';
            if (!r.n) {
                return `<div class="global-card hb-carte-site" style="--hb-couleur:${s.couleur}"><div class="global-card-title">${esc(s.nom)}</div>` +
                    `<div class="global-card-date">${esc(type)} · ${esc(t.nom)}</div><p>Aucune donnée publiée pour les 12 derniers mois.</p></div>`;
            }
            const ligne = (lib, val, extra) => `<span>${lib} : <strong>${val == null ? '—' : nf(val)}</strong>${extra || ''}</span>`;
            return `<div class="global-card hb-carte-site" style="--hb-couleur:${s.couleur}">` +
                `<div class="global-card-title">${esc(s.nom)}</div>` +
                `<div class="global-card-date">${esc(type)} · ${esc(t.nom)}</div>` +
                `<div class="global-card-total">${nf(r.moyenne)}<span class="global-card-unit">passages par jour</span></div>` +
                `<div class="global-card-sub">Moyenne sur ${nf(r.n)} jours, du ${dateLongue(r.premier)} au ${dateLongue(r.dernier)}</div>` +
                `<div class="global-card-meta">` +
                ligne('Du lundi au vendredi', r.semaine) +
                ligne('Samedi et dimanche', r.finSemaine) +
                ligne('30 derniers jours', r.trente, r.nTrente < 30 ? ` <span class="hb-faible">(${r.nTrente} jours avec données)</span>` : '') +
                ligne('Record', r.record[1], ` <span class="hb-faible">(${dateLongue(r.record[0])})</span>`) +
                (r.zeros ? `<span class="hb-faible">Dont ${nf(r.zeros)} ${r.zeros > 1 ? 'jours' : 'jour'} à zéro passage</span>` : '') +
                (r.avantService ? `<span class="hb-faible">${nf(r.avantService)} ${r.avantService > 1 ? 'jours' : 'jour'} à zéro avant le premier passage compté, retirés</span>` : '') +
                (s.note ? `<span class="hb-faible">${esc(s.note)}</span>` : '') +
                `</div>` +
                `<a class="global-card-cta" href="./#${encodeURIComponent(s.ids[0])}">Voir le compteur →</a>` +
                `</div>`;
        }).join('');
    }

    function rendreCarte(data, resultats, troncons) {
        if (typeof L === 'undefined') return;
        const carte = L.map('hb-carte', { scrollWheelZoom: false });
        const points = [];
        (troncons || []).forEach(tr => {
            const info = TRONCONS.find(x => x.id === tr.id);
            if (!info) return;
            tr.lignes.forEach(ligne => {
                const ll = ligne.map(([lng, lat]) => [lat, lng]);
                ll.forEach(p => points.push(p));
                L.polyline(ll, { color: info.couleur, weight: 7, opacity: 0.9, dashArray: info.pointille ? '8 7' : null })
                    .bindTooltip(`${info.nom} · ${info.etat}`, { sticky: true })
                    .addTo(carte);
            });
        });
        document.getElementById('hb-legende-carte').innerHTML = TRONCONS.map(t =>
            `<span class="hb-legende-item"><i class="hb-legende-trait${t.pointille ? ' hb-legende-pointille' : ''}" style="--c:${t.couleur}"></i>${esc(t.nom)} <span class="hb-faible">· ${esc(t.etat)}</span></span>`).join('');
        resultats.forEach(r => {
            const loc = data.counterLocations[r.site.ids[0]];
            if (!loc) return;
            points.push([loc.lat, loc.lng]);
            const texte = `<strong>${esc(r.site.nom)}</strong><br>` +
                (r.n ? `${nf(r.moyenne)} passages par jour en moyenne<br>` : 'Aucune donnée récente<br>') +
                `<a href="./#${encodeURIComponent(r.site.ids[0])}">Voir le compteur →</a>`;
            L.circleMarker([loc.lat, loc.lng], { radius: 8, color: '#0f1f17', weight: 2, fillColor: '#ffffff', fillOpacity: 1 })
                .bindTooltip(r.site.nom, { direction: 'top', offset: [0, -6] })
                .bindPopup(texte)
                .addTo(carte);
        });
        if (points.length) carte.fitBounds(points, { padding: [30, 30] });
        else carte.setView([45.565, -73.66], 13);
    }

    function rendreMois(resultats) {
        const mois = [...new Set(resultats.flatMap(r => Object.keys(r.mois)))].sort();
        const avecDonnees = resultats.filter(r => r.n);
        charts.mois = new Chart(document.getElementById('hb-mois-chart'), {
            type: 'bar',
            data: {
                labels: mois.map(moisLabel),
                datasets: avecDonnees.map(r => ({
                    label: r.site.nom, backgroundColor: r.site.couleur, borderRadius: 3,
                    data: mois.map(m => r.mois[m] ? Math.round(r.mois[m].moy) : null),
                    jours: mois.map(m => r.mois[m] ? r.mois[m].n : 0)
                }))
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12 } },
                    tooltip: { callbacks: { label: c => `${c.dataset.label} : ${nf(c.raw)} par jour (${c.dataset.jours[c.dataIndex]} jours)` } }
                },
                scales: { y: { beginAtZero: true, title: { display: true, text: 'Passages par jour' } } }
            }
        });
        const tete = '<tr><th>Mois</th>' + avecDonnees.map(r => `<th>${esc(r.site.nom)}</th>`).join('') + '</tr>';
        const corps = mois.map(m => '<tr><td>' + moisLabel(m) + '</td>' + avecDonnees.map(r => {
            const x = r.mois[m];
            return x ? `<td><strong>${nf(x.moy)}</strong> <span class="hb-faible">(${x.n} j)</span></td>` : '<td>—</td>';
        }).join('') + '</tr>').join('');
        document.getElementById('hb-mois-table').innerHTML =
            `<table class="data-table"><caption class="hb-legende-tableau">Moyenne de passages par jour (nombre de jours avec données)</caption><thead>${tete}</thead><tbody>${corps}</tbody></table>`;
    }

    function lisser(jours, n) {
        const valeurs = new Map(jours);
        return jours.map(([d]) => {
            const fen = [];
            for (let k = 0; k < n; k++) { const v = valeurs.get(ajouterJours(d, -k)); if (v != null) fen.push(v); }
            return [d, fen.length >= Math.ceil(n / 2) ? fen.reduce((a, b) => a + b, 0) / fen.length : null];
        });
    }

    function rendreJours(resultats, lissage) {
        const avecDonnees = resultats.filter(r => r.n);
        const dates = [...new Set(avecDonnees.flatMap(r => r.jours.map(([d]) => d)))].sort();
        const sets = avecDonnees.map(r => {
            const serie = new Map(lissage ? lisser(r.jours, lissage) : r.jours);
            return {
                label: r.site.nom, borderColor: r.site.couleur, backgroundColor: r.site.couleur,
                data: dates.map(d => serie.has(d) ? (serie.get(d) == null ? null : Math.round(serie.get(d))) : null),
                borderWidth: lissage ? 2 : 1.4, pointRadius: 0, pointHoverRadius: 4, tension: 0.2, spanGaps: false
            };
        });
        if (charts.jours) { charts.jours.data.datasets = sets; charts.jours.update(); return; }
        charts.jours = new Chart(document.getElementById('hb-jours-chart'), {
            type: 'line',
            data: { labels: dates, datasets: sets },
            options: {
                responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12 } },
                    tooltip: {
                        callbacks: {
                            title: items => { const d = items[0].label; return JOURS[jourSemaine(d)] + ' ' + dateLongue(d); },
                            label: c => c.raw == null ? null : `${c.dataset.label} : ${nf(c.raw)}`
                        }
                    }
                },
                scales: {
                    x: { ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10, callback: function (v) { const d = this.getLabelForValue(v); return moisLabel(d.slice(0, 7)); } } },
                    y: { beginAtZero: true, title: { display: true, text: 'Passages' } }
                }
            }
        });
    }

    function rendreSemaine(resultats) {
        const avecDonnees = resultats.filter(r => r.n);
        charts.semaine = new Chart(document.getElementById('hb-semaine-chart'), {
            type: 'bar',
            data: {
                labels: JOURS_COURTS,
                datasets: avecDonnees.map(r => ({
                    label: r.site.nom, backgroundColor: r.site.couleur, borderRadius: 3,
                    data: r.jourSemaine.map(x => x.moy == null ? null : Math.round(x.moy)),
                    jours: r.jourSemaine.map(x => x.n)
                }))
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12 } },
                    tooltip: { callbacks: { label: c => `${c.dataset.label} : ${nf(c.raw)} par jour (${c.dataset.jours[c.dataIndex]} jours)` } }
                },
                scales: { y: { beginAtZero: true, title: { display: true, text: 'Passages par jour' } } }
            }
        });
    }

    function rendreMethode(resultats) {
        const items = [
            'Source : passages publiés par la Ville de Montréal (<a href="https://donnees.montreal.ca/fr/dataset/cyclistes" target="_blank" rel="noopener">données ouvertes, compteurs de cyclistes ↗</a>), mêmes données que le reste du site, sur les 12 derniers mois glissants. Tous les compteurs retenus ont commencé à publier en 2026 : leur historique complet est donc inclus.',
            'Les deux directions sont additionnées. Pour les carrefours où la Ville publie deux capteurs photo/vidéo (Saint-Denis, Saint-Vital), les deux sont additionnés, jour par jour, seulement les jours où les deux ont transmis des données.',
            'Chaque moyenne part du premier jour où le compteur a compté au moins un passage : les zéros publiés avant sa mise en service sont retirés. ' +
                (resultats.filter(r => r.avantService).map(r => `${esc(r.site.nom)} : ${nf(r.avantService)} ${r.avantService > 1 ? 'jours retirés' : 'jour retiré'}`).join(' ; ') || 'Aucun compteur concerné') + '.',
            'Ensuite, tous les jours publiés comptent, y compris les jours à zéro passage (panne, tempête). ' +
                (resultats.filter(r => r.zeros).map(r => `${esc(r.site.nom)} : ${nf(r.zeros)} ${r.zeros > 1 ? 'jours' : 'jour'} à zéro`).join(' ; ') || 'Aucun jour à zéro') + '.',
            'Les compteurs ne sont pas additionnés entre eux : un même cycliste passe devant plusieurs compteurs. Chaque moyenne vaut pour un point du boulevard.',
            '« Du lundi au vendredi » comprend les jours fériés. « 30 derniers jours » : les 30 jours qui précèdent la dernière donnée publiée du compteur.',
            'Moyenne sur 7 jours : moyenne des jours avec données parmi les 7 derniers, affichée si au moins 4 jours en ont.',
            'Non retenus : les capteurs du carrefour Christophe-Colomb & Henri-Bourassa (det-01269-…), que la Ville rattache à la rue Christophe-Colomb et non au boulevard. Le tronçon Lajeunesse – De Saint-Firmin n’a pas d’autre compteur, et le tronçon de Saint-Laurent (hors REV) n’en a aucun.'
        ];
        document.getElementById('hb-methode').innerHTML = items.map(t => `<li>${t}</li>`).join('');
    }

    function lienPv(c, page, resolution) {
        return `<a href="${PV[c.seance]}#page=${page}" target="_blank" rel="noopener">Procès-verbal du comité exécutif du ${c.seanceTexte}, résolution ${resolution} (p. ${page}) ↗</a>`;
    }

    function rendreCouts() {
        const somme = c => c.lignes.reduce((s, [, v]) => s + v, 0);
        document.getElementById('hb-couts-resume').innerHTML =
            `<div class="hb-chiffre"><span class="hb-chiffre-val">21\u00a0M$</span><span class="hb-chiffre-lib">Selon Projet Montréal, le coût de la piste cyclable seulement est plutôt de 21\u00a0M$. Les montants des dossiers ci-dessous couvrent l\u2019ensemble du réaménagement du boulevard.</span></div>` +
            `<p class="hb-citation">Alan DeSousa, responsable de la mobilité au comité exécutif de la Ville de Montréal sous l\u2019administration de Soraya Martinez Ferrada, a confirmé à la séance de la Commission sur les finances et l\u2019administration du 30 novembre 2026 que la piste cyclable seule ne coûtait pas 130\u00a0M$, puisque le projet comprenait aussi un SRB et des travaux d\u2019infrastructures souterraines.</p>`;

        document.getElementById('hb-couts').innerHTML = COUTS.map(c => {
            const max = Math.max(...c.lignes.map(([, v]) => v));
            const lignes = c.lignes.map(([lib, v]) =>
                `<tr><td>${esc(lib)}<span class="hb-barre" style="width:${(v / max * 100).toFixed(1)}%"></span></td><td><strong>${md(v)}</strong></td></tr>`).join('');
            const total = c.total != null
                ? `<tr class="hb-total"><td>Total autorisé</td><td>${md(c.total)}</td></tr>`
                : `<tr class="hb-total hb-total-calcule"><td>Somme des tâches listées <span class="hb-faible">(calcul)</span></td><td>${md(somme(c))}</td></tr>`;
            const compris = c.compris ? `<div class="hb-compris"><div class="hb-compris-titre">Travaux compris</div>` +
                c.compris.map(([k, v]) => `<p><strong>${esc(k)}</strong> · ${esc(v)}</p>`).join('') + `</div>` : '';
            const contexte = c.contexte ? `<p class="hb-contexte">${esc(c.contexte.texte)} ${lienPv(c, c.contexte.page, c.contexte.resolution)}, dossier ${c.contexte.dossier}.</p>` : '';
            return `<article class="global-section hb-cout${c.troncon ? '' : ' hb-cout-hors'}">` +
                `<p class="hb-cout-lieu">${esc(c.lieu)}</p>` +
                `<h3 class="hb-cout-titre">${esc(c.titre)}</h3>` +
                `<p class="hb-cout-nature">${esc(c.nature)}</p>` +
                `<div class="data-table-wrap"><table class="data-table hb-table-couts"><thead><tr><th>${esc(c.colonne)}</th><th>Montant</th></tr></thead><tbody>${lignes}${total}</tbody></table></div>` +
                compris +
                `<ul class="hb-cout-notes">${c.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` +
                `<div class="hb-decision"><div class="hb-compris-titre">Ce que dit la résolution</div><p>Le comité exécutif a résolu de recommander au conseil d’agglomération d’${esc(c.decision)}</p></div>` +
                contexte +
                `<p class="hb-source"><span class="hb-source-tag">Source · Ville de Montréal</span>Comité exécutif du ${esc(c.seanceTexte)} · dossier ${esc(c.dossier)}<br>` +
                `${lienPv(c, c.page, c.resolution)} · <a href="${ODJ[c.seance]}" target="_blank" rel="noopener">ordre du jour adopté ↗</a>` +
                (c.fiche ? ` · <a href="${c.fiche}" target="_blank" rel="noopener">fiche « Projet Henri-Bourassa » de l’arrondissement de Saint-Laurent ↗</a>` : '') +
                `</p></article>`;
        }).join('');
    }

    function rendreSources() {
        const liens = [
            [PAGE_PROJET, 'Le boulevard Henri-Bourassa : un corridor de mobilité durable', 'montreal.ca, page du projet (tronçons, calendrier, travaux)'],
            [COMMUNIQUE, 'Mise en service officielle du premier segment du corridor de mobilité durable Henri-Bourassa', 'montreal.ca, communiqué du 17 décembre 2024'],
            [PAGE_SAINT_LAURENT, 'Projet Henri-Bourassa (Saint-Laurent)', 'montreal.ca, tronçon Pitfield – Félix-Leclerc'],
            ...COUTS.map(c => [PV[c.seance] + '#page=' + c.page, `Procès-verbal du comité exécutif du ${c.seanceTexte}`, `résolution ${c.resolution}, dossier ${c.dossier}, page ${c.page}`]),
            [PV['2024-05-08'] + '#page=7', 'Procès-verbal du comité exécutif du 8 mai 2024', 'résolution CE24 0700, dossier 1247231017 (contrat Pavages Métropolitain inc.), page 7'],
            ['https://donnees.montreal.ca/fr/dataset/cyclistes', 'Compteurs de cyclistes', 'données ouvertes de la Ville de Montréal (CC BY 4.0)'],
            ['https://donnees.montreal.ca/dataset/geobase', 'Géobase', 'données ouvertes de la Ville de Montréal (CC BY 4.0), tracé des tronçons sur la carte']
        ];
        document.getElementById('hb-sources').innerHTML = liens.map(([u, t, d]) =>
            `<li><a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a><span class="hb-faible"> · ${esc(d)}</span></li>`).join('');
    }

    function fraicheur(data) {
        const m = /^(\d{4})-(\d{2})-(\d{2}) à (\d{2}):(\d{2})$/.exec(data.generatedAt || '');
        const quand = m ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5])) : null;
        const texte = quand
            ? quand.toLocaleDateString('fr-CA', { timeZone: 'America/Toronto', day: 'numeric', month: 'long', year: 'numeric' })
              + ' à ' + quand.toLocaleTimeString('fr-CA', { timeZone: 'America/Toronto', hour: 'numeric', minute: '2-digit' })
            : data.generatedAt;
        document.querySelectorAll('[data-fraicheur]').forEach(el => {
            el.textContent = `Données à jour au ${texte} · mises à jour automatiquement chaque jour`;
            el.hidden = false;
        });
        document.getElementById('app-version').textContent = data.version;
    }

    function finChargement() {
        const ld = document.getElementById('loading-screen');
        if (!ld) return;
        ld.classList.add('done', 'ch-sortie');
        setTimeout(() => ld.remove(), 400);
        const contenu = document.getElementById('hb-page');
        if (contenu && !matchMedia('(prefers-reduced-motion: reduce)').matches) contenu.classList.add('ch-arrivee');
    }

    function erreur(message) {
        const ld = document.getElementById('loading-screen');
        if (!ld) return;
        ld.classList.add('ch-erreur');
        const titre = ld.querySelector('.loading-title');
        if (titre) titre.textContent = 'Données indisponibles';
        const sub = ld.querySelector('.loading-sub');
        if (sub) { sub.textContent = message; sub.hidden = false; }
    }

    rendreTroncons();
    rendreCouts();
    rendreSources();
    themeCharts();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', themeCharts);

    Promise.all([
        fetch('data/site.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
        fetch('data/troncons-henri-bourassa.json').then(r => r.ok ? r.json() : null).catch(() => null)
    ]).then(([data, troncons]) => {
        fraicheur(data);
        const resultats = SITES.map(s => calculerSite(data, s));
        rendreCartes(resultats);
        rendreMois(resultats);
        rendreJours(resultats, 0);
        rendreSemaine(resultats);
        rendreMethode(resultats);
        finChargement();
        rendreCarte(data, resultats, troncons);
        document.querySelectorAll('.hb-btn[data-lissage]').forEach(b => b.addEventListener('click', () => {
            document.querySelectorAll('.hb-btn[data-lissage]').forEach(x => { x.classList.toggle('actif', x === b); x.setAttribute('aria-pressed', String(x === b)); });
            rendreJours(resultats, +b.dataset.lissage);
        }));
    }).catch(() => erreur('Impossible de charger les données des compteurs. Réessayez dans quelques instants.'));
})();
