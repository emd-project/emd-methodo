# emd-geo-loop — janvier 2027

- Exécuté le 2027-01-01 (tâche planifiée cloud).
- Source : MentionMeters sectoriels (org `019eca9c-5b96-7bfb-9cb9-867ba22c8bd8`), lecture seule : aucun job lancé, aucun crédit dépensé.
- Filtres : `countries: ["BE"]` + `languages: ["fr"]`. Fenêtre : 2026-12-01 → 2026-12-31. Dernier job terminé : 2026-12-30 sur tous les secteurs lus.
- Décembre n'était vide sur aucun secteur, la fenêtre n'a donc pas été élargie.

**Adaptations d'outils :**

| Outil dans le prompt | Outil réellement appelé |
|---|---|
| `get_user_info` / `list_all_projects` / `set_active_context` | `list_projects` / `get_project_context` |
| `analytics_fanouts_top` | `analytics_list` report `fan-outs`, agrégé par thème (regex) dans `run_code` |
| `tlds: ["be"]` | `sources/domains` avec `search: ".be"` |

Sur les fan-outs, « N occurrences » compte les phrases d'un thème. Leur answerCount vaut presque toujours 1.

## Synthèse

- **33 sites servis**, 8 secteurs lus. Chaque site a reçu un seul commit, sur `content/priorites-geo.md`, contenu non vide.
- **181 briefs ouverts**, reconduits d'octobre compris : **50 classements / 131 articles**.
- **Briefs d'octobre déjà publiés** : cochés [x] et retirés de la liste active.
- **0 ligne ajoutée à `content/classements-planifies.md`**. Le fichier n'existe que sur 3 sites : meilleure-voiture.be (32 Ko), meilleure-voiture-electrique (20,7 Ko) et meilleure-carte-credit.be (37 Ko). L'outil d'écriture remplace le fichier entier, donc le recopier en entier risquait de le tronquer. Les slugs proposés figurent dans les briefs : `berlines-les-plus-sures-euroncap`, `meilleures-compactes-jeune-conducteur`, `voiture-electrique-familiale-pas-chere`.
- **Accès GitHub** : `gh api` est refusé sur les repos du réseau dans cette session. Toutes les lectures et écritures passent par nano-mentionbox.

## Sites sautés

**Live ou Configuré, mais aucun secteur de la table ne correspond :**
- meilleur-parti-politique.be : un projet Politics existe, mais il n'est pas dans la table.
- meilleur-cabinet-avocat.be (Juridique)
- gestion-copropriete.be (Juridique)
- besttennisshoes.be (Sport)
- meilleur-hotel-bruges.be : un projet Hospitality existe, mais il n'est pas dans la table.
- fonds-investissement.be : investissement PME, hors banque, néobanque, carte et épargne.
- meilleure-beaute-demo.be : repo de démo interne.

**Hors statut (non traités) :**
- Cassés : meilleur-operateur-mobile.be et meilleure-banque.be.
- beste-waterdispenser.be : non déployé.
- « À refaire » : meilleur-avocat.be.

---

## AUTOMOTIVE (projet `019eca9c…8225`)

**Top .be cités (citationRate) :**
1. vroom.be 14,29 %
2. meilleure-voiture.be 12,92 %
3. autoscout24.be 12,64 %
4. meilleure-voiture-utilitaire.be 9,15 %
5. moniteurautomobile.be 7,45 %
6. meilleure-citadine.be 4,86 %
7. meilleur-suv.be 4,06 %
8. evinfo.be 3,96 %
9. meilleure-voiture-electrique.be 3,82 %
10. gocar.be 3,49 %

Tous domaines confondus, le premier est caroom.fr (22,5 %).

**Volume :** 779 fan-outs. **Cellules faibles sur tout le réseau auto :** sécurité et confort.

**Arbitrages entre sites frères :**
- Vans de passagers : meilleure-voiture-7-places.be.
- Pick-up : meilleure-voiture-utilitaire.be.
- « Berlines Euro NCAP » et « marques confortables » : meilleure-voiture.be.
- Achat chiffré : voiture-familiale.be. Usage à bord : meilleure-voiture-familiale.be.

### meilleure-voiture.be (main) — 9 briefs (4 classements / 5 articles)

- **Position :** rang 5 tous domaines, 2e .be. 12,92 %, 274 citations.
- **Cellules faibles :** confort 4,55 %, sécurité 1,32 %.
- **Reconduits :**
  - marque la plus fiable (classement)
  - marques Euro NCAP (classement)
  - Superb ou Passat
  - garantie constructeur
  - marché belge FEBIAC
- **Nouveaux :**
  - berlines les plus sûres Euro NCAP (classement, fan-out 18)
  - compactes jeune conducteur (classement, fan-out 14)
  - marques les plus confortables (article, fan-out 2 + cellule faible)
  - recalibrage de la caméra ADAS après pare-brise (evergreen)
- **Écartés :**
  - citadines, SUV, pick-up, vans et luxe : vont aux sites frères
  - « marques rapport qualité-prix » (5) : trop proche de marques-les-plus-fiables
  - GSR2 : au calendrier de meilleur-suv.be (#148)
  - motos : aucun site moto
- **Dette :** `meilleurs-pick-up` reste non coché dans `classements-planifies.md`, alors que le sujet appartient au site utilitaire.

### meilleur-suv.be (main) — 7 briefs (3 classements / 4 articles)

- **Position :** rang 15, 7e .be. 4,06 %. Cellule confort 0,23 %.
- **Reconduits :**
  - SUV confortables (classement)
  - SUV le mieux équipé pour son prix (classement)
  - SUV mode de vie actif (classement)
  - RAV4 après 100 000 km
- **Nouveaux :**
  - Bayon ou Stonic (fan-out 3, parmi 12 « SUV abordables »)
  - pourquoi un SUV est moins confortable (fan-out confort 18)
  - pression des pneus sur un SUV chargé ou attelé (evergreen)
- **Écartés :**
  - SUV Euro NCAP (26) : publié, et #147/#148 au calendrier
  - SUV de luxe confortables (23) : vont au site luxe
  - SUV rapport qualité-prix (12) : déjà couvert par `suv-pas-chers`
  - SUV électriques et familiaux : déjà publiés

### meilleure-citadine.be (main) — 6 briefs (0 classement / 6 articles)

- **Position :** rang 13, 6e .be. 4,86 %.
- **Nouveaux :**
  - Jazz ou Yaris (fan-out 21)
  - Polo ou 208 (24)
  - Fabia ou i20 (18)
  - pare-chocs abîmé en stationnement (evergreen)
  - adaptateur CarPlay sans fil (matériel)
  - se garer à Namur (info)
- **Cochés d'octobre :** `rayon-de-braquage-citadine-facile-a-garer` et `camera-de-recul-ou-radar-citadine`.
- **Écartés :**
  - Euro NCAP (22) : page `crash-test-citadines-euro-ncap` à rafraîchir plutôt que doubler
  - confort (17) : déjà publié
  - rapport qualité-prix (23), occasion (13), jeune conducteur (10) : couverts
  - boîte automatique : couverte
  - ISA zone 30 : proche de #148

### meilleure-voiture-de-luxe.be (main) — 8 briefs (0 classement / 8 articles)

- **Position :** absent des 157 domaines .be cités.
- **Reconduits :**
  - EQS ou i7
  - XC90, GLE ou RX
  - vol par relais (keyless)
  - entretien du cuir
- **Coché :** import.
- **Nouveaux :**
  - EQE ou i5 en voiture de société (fan-out 10)
  - Série 3, Classe C ou A5 : coût de détention (8 + 7)
  - coder la batterie 12 V (evergreen)
  - insonorisation des premium (info)
- **Écartés :**
  - Classe E ou Série 5 (28) : planifié dans site-plan.json
  - Classe S / Série 7 : publié
  - berlines Euro NCAP et marques confortables : attribués à meilleure-voiture.be

### meilleure-voiture-utilitaire.be (main) — 9 briefs (3 classements / 6 articles)

- **Position :** rang 10, 4e .be. 9,15 %. Cellule pick-up 51,92 %.
- **Reconduits (classements) :**
  - vans aménagés
  - fourgons confortables
  - utilitaires Euro NCAP
- **Nouveaux :**
  - pick-up le plus confortable (fan-out 36)
  - avis Toyota Hilux (nommé 84 fois)
  - D-Max ou Musso (12)
  - entretien d'un pick-up 4x4 (evergreen)
  - panne de camionnette sur autoroute (evergreen)
  - garantie des utilitaires par marque (info)
- **Écartés :**
  - vans de passagers (26) : vont au site 7 places
  - fourgons rapport qualité-prix (11) et vans compacts (9) : publiés
  - avis Amarok : couvert par l'avis Ranger
  - pick-up américains : hors marché

### meilleure-voiture-familiale.be (main) — 5 briefs (2 classements / 3 articles)

- **Position :** 11e .be. 3,16 %. Sécurité 1,05 % (euroncap.com 61,58 %), électrique 0 %.
- **Briefs :**
  - citadine la plus familiale (classement, reconduit, fan-out 17)
  - familiales qui protègent le mieux les enfants selon Euro NCAP (classement, 23)
  - Jazz ou Yaris pour une famille de quatre (21)
  - long trajet avec des enfants (evergreen, 31)
  - enfant enfermé dans la voiture avec les clés (evergreen)
- **Cochés :** 4 briefs d'octobre.
- **Répartition :** aucun brief informationnel honnête ce mois.
- **Écartés :**
  - ludospaces (20) : duels déjà publiés
  - berlines familiales (29) : calendrier #25/#26
  - électriques familiales (40) : vont au site électrique
  - litres VDA : page existante sur le site 7 places

### voiture-familiale.be (main, Configuré) — 6 briefs (1 classement / 5 articles)

- **Position :** non cité.
- **Briefs :**
  - meilleur prix par litre de coffre (classement, reconduit ; fan-outs coffre 32 et famille + prix 52)
  - Sandero Stepway ou Fabia en euros (4 fan-outs directs, 10 avec un modèle qualifié famille)
  - Duster ou S-Cross (2)
  - reprise en concession (evergreen)
  - immatriculer une familiale neuve (evergreen)
  - prix moyen d'une familiale neuve par carrosserie (info, 52)
- **Écartés :**
  - citadine familiale : va au site frère
  - berlines d'occasion : proche d'une page existante du site frère
  - « moins chères sur 5 ans » : proche du classement rapport qualité-prix du site frère
  - hybrides pas chères : planifiées sur le site hybride
- **À savoir :** calendrier-edito.md et mots-cles.md sont encore des gabarits TODO, et le site n'a pas de piliers.md.

### meilleure-voiture-7-places.be (main) — 6 briefs (1 classement / 5 articles)

- **Position :** 31e .be. 0,94 %, contre 2,85 % en septembre : net recul. Cellule vans 6,54 % (autoscout24.be 24,62 %).
- **Briefs :**
  - meilleur van 8-9 places (classement, reconduit, fan-out 45)
  - assurance et consommation d'un 7 places à pleine charge (reconduit)
  - Tourneo Custom ou Multivan (34)
  - Proace Verso ou Traveller (9)
  - voyant AdBlue sur un van diesel (evergreen)
  - qui est qui dans les vans de passagers (info, 45)
- **Écartés :**
  - vans aménagés (15) : vont au site utilitaire
  - vans d'occasion et ludospaces : publiés
  - grands SUV confort : vont à meilleur-suv.be

### meilleure-voiture-electrique.be (branche `claude/no-image-spec-generator-nTjFC`) — 6 briefs (1 classement / 5 articles)

- **Position :** 9e .be. 3,82 %. Cellule électrique 29,62 % (1re place), autonomie 3,75 % (vroom.be 18,75 %).
- **Briefs :**
  - Renault 4 E-Tech (reconduit)
  - électrique familiale pas chère (classement, fan-out 14)
  - Ioniq 6 : autonomie réelle et prix (9)
  - Lucid Air en Belgique (info, 17)
  - la borne refuse de charger (evergreen, 22)
  - laver une voiture électrique (evergreen)
- **Cochés :** les 6 briefs d'octobre.
- **Écartés :** autonomie record, longs trajets, rapport qualité-prix, Model 3, iX3, Elroq. Tous déjà couverts.

### meilleure-voiture-hybride.be (main) — 6 briefs (1 classement / 5 articles)

- **Position :** première apparition, 0,05 % (1 citation).
- **Briefs :**
  - berlines hybrides par architecture (classement, reconduit, fan-out 6)
  - Clio E-Tech ou Yaris Hybrid (49 fan-outs nommant les deux modèles)
  - Duster Hybrid 140 (13)
  - Toyota et l'hybride : forces, faiblesses, rappels (info, 7)
  - remorquer une hybride en panne (evergreen)
  - car-wash et compartiment moteur (evergreen)
- **Écartés :** entrées planned de site-plan.json, SUV actifs.

---

## TELECOM (projet `019ecfe0…88dc`)

**Top .be cités (citationRate) :**
1. test-achats.be 28,92 %
2. selectra.be 28,87 %
3. proximus.be 25,28 %
4. astel.be 24,62 %
5. **quel-operateur-choisir.be 19,72 %**
6. callmepower.be 18,87 %
7. orange.be 14,29 %
8. mobilevikings.be 11,32 %

**Volume :** 683 fan-outs, 183 domaines .be.

### quel-operateur-choisir.be (main) — 5 briefs (0 classement / 5 articles)

- **Position :** 5e .be, 418 citations. Cellules faibles : assurance 0 %, appareils 4,06 %.
- **Briefs :**
  - avis Mobile Vikings (fan-out 9)
  - avis BASE (7)
  - avis Scarlet (9)
  - faux SMS au nom de son opérateur (evergreen)
  - parts de marché des opérateurs (6)
- **Cochés :** 4 briefs d'octobre.
- **Écartés :** couverture (93), service client (124), packs famille et pro, avis Orange et Proximus, DIGI. Tous déjà couverts.
- **À savoir :** pas de piliers.md.

### quel-abonnement-gsm-choisir.be (main) — 5 briefs (2 classements / 3 articles)

- **Position :** 0,05 %, rang 390.
- **Briefs :**
  - abonnements GSM sans engagement (classement, reconduit, 23)
  - assurances smartphone (classement, 18 ; cellule assurance à 0 % pour le site, proximus.be 53,75 %)
  - louer ou financer son smartphone (7)
  - activer une eSIM (evergreen, 8)
  - GSM payé par l'employeur (47)
- **Écartés :**
  - forfait le moins cher : va à QOC
  - roaming (36) : couvert
  - prépayé et illimité : publiés sur meilleur-abonnement-5g.be

### meilleur-abonnement-5g.be (main) — 6 briefs (1 classement / 5 articles)

- **Position :** 0,75 %, rang 69.
- **Briefs :**
  - smartphones 5G milieu de gamme (classement, 36, angle réseau strict)
  - edpnet, Neibo, UNDO
  - Orange Mobile Small (8)
  - plus de réseau à l'étranger (evergreen)
  - fin de la 2G (evergreen)
  - pourquoi la 5G coûte plus cher (5)
- **À savoir :**
  - l'ancien fichier (35 Ko) contenait un journal de runs, désormais accessible par le blob `f70ad6d` ;
  - lignes de calendrier à cocher : 9, 19, 21, 24, 27, 28, 31, 39, 51, 56, 64 ;
  - la page `mobile-vikings-illimite-25-euros` place la marque sur le réseau Orange, alors qu'elle est sur Proximus ;
  - pas de piliers.md.

### comparer-abonnement-tv.be (main) — 6 briefs (1 classement / 5 articles)

- **Position :** 0,66 %, rang 75.
- **Briefs :**
  - plateformes de streaming (classement, reconduit, 54)
  - changer ou suspendre sa formule (14)
  - service client du streaming (23)
  - télécharger hors ligne (12)
  - streaming sans publicité (8)
  - streaming qui saccade (evergreen, 9)
- **Écartés :** prix du streaming (52), écrans / famille (17), packs TV (66). Tous déjà couverts.

### meilleur-operateur-internet.be (main, Configuré) — 5 briefs (3 classements / 2 articles)

- **Position :** absent.
- **Briefs :**
  - box des opérateurs (classement, reconduit)
  - opérateurs internet en Wallonie (classement, 15)
  - opérateurs internet en Flandre (classement, 24)
  - FAI le plus fiable (6)
  - installer sa box soi-même (evergreen)
- **Écartés :**
  - service client (32) : va à QOC
  - débit (26) : va au site fibre
  - Bruxelles : déjà couvert
  - Telenet ou Orange en Flandre : cannibaliserait le classement Flandre
- **Dette :** `/classement/meilleur-operateur-internet` de meilleure-fibre-internet.be vise le head term de ce site.

### meilleure-fibre-internet.be (main) — 6 briefs (0 classement / 6 articles)

- **Position :** 2,83 %, rang 29 (0,31 % en octobre).
- **Briefs :**
  - 10 Gbit/s (13)
  - qui construit la fibre (16)
  - fibre symétrique (11)
  - délai de raccordement
  - travaux de raccordement
  - améliorer son Wi-Fi sans rien acheter (nouveau)
- **Écartés :** classement des fournisseurs les plus rapides, avis de marque, doublons du pipeline.
- **À savoir :** pas de piliers.md.

### internet-pas-cher.be (main, Configuré) — 5 briefs (2 classements / 3 articles)

- **Position :** absent.
- **Briefs :**
  - pas cher sans engagement (classement, 14)
  - rapport qualité-prix (classement, 11 ; cellule prix : test-achats.be 37,08 %)
  - pas cher en Flandre (8)
  - pas cher pour une famille (12)
  - expatrié sans compte bancaire belge
- **Écartés :** étudiant, internet seul, 4G/5G (va au site 5G), télétravail, offre sociale. Tous déjà couverts.

---

## BANKING (projet `019ecabc…fb6b`)

**Top .be cités (citationRate) :**
1. guide-epargne.be 33,92 %
2. bnpparibasfortis.be 26,56 %
3. test-achats.be 26,32 %
4. kbc.be 16,42 %
5. beobank.be 14,01 %
6. belfius.be 13,35 %
7. wikifin.be 11,98 %
8. **meilleure-carte-credit.be 8,68 % (12e)**

**Volume :** 962 fan-outs.

**Trou du parc :** crédit hypothécaire (113 fan-outs) et crédit à la consommation (110) ne sont couverts par aucun site Live.

**Volume de briefs :** les 6 sites ont moins de 5 briefs. L'anti-cannibalisation prime sur le quota, et les plans sont saturés.

- **comparer-banque.be (main) — 3 briefs (0 classement / 3 articles)**
  - Position : absent.
  - Briefs : banque privée (reconduit, 82) ; Crelan, coût du compte à vue (8) ; attestation bancaire banque par banque (evergreen).
  - Écartés : service client et solidité (publiés), packs premium, phishing.
- **meilleure-carte-credit.be (branche `claude/setup-nextjs-apple-guide-En4gb`) — 1 brief (article)**
  - Position : 12e, 8,68 %, 184 citations. 1re source de la catégorie cartes.
  - Brief : carte de charge American Express (32).
  - « Prélèvement récurrent » coché, car publié.
  - Infinite / World Elite (28) : promouvoir le brief d'août « Amex Platinum vs World Elite » plutôt qu'en ouvrir un nouveau.
- **comparer-carte-credit.be (main) — 4 briefs (0 classement / 4 articles)**
  - Position : 1,84 %, rang 54.
  - Briefs : contester une transaction chez ING ; contester une transaction chez BNP Paribas Fortis ; fraude non détectée (8) ; vérifier qu'un prêteur est agréé (evergreen, 10).
  - À savoir : calendrier et mots-clés sont encore des gabarits TODO.
- **comparer-compte-epargne.be (main, Configuré) — 3 briefs (3 classements, reconduits)**
  - Position : absent.
  - Briefs : comptes à terme (11) ; épargne en ligne (36) ; épargne enfant (20).
  - Maintenance : les taux du classement datent du 2026-07-22, à rafraîchir en priorité.
- **meilleure-neobanque.be (main) — 3 briefs (2 classements / 1 article)**
  - Position : 0,19 %, rang 228, en recul.
  - Briefs : applications d'investissement (reconduit, 213) ; Bolero ou Trade Republic (76 / 49) ; applications bancaires (classement, 27).
  - Reste à faire : l'item Aion n'est pas à jour, et le site n'a pas de piliers.md.
- **meilleure-carte-bancaire.be (main, Configuré) — 2 briefs (1 classement / 1 article)**
  - Position : absent.
  - Briefs : cartes jeunes (reconduit, 20) ; bloquer temporairement sa carte de débit (12).

---

## ENERGY (projet `019ecb4e…c926`)

**Top .be cités (citationRate) :**
1. test-achats 25,28 %
2. comparateur-energie 16,56 %
3. creg 14,76 %
4. cwape 12,12 %
5. callmepower 9,67 %
6. engie 8,73 %
7. luminus 8,49 %

**Volume :** 798 fan-outs. Carburant (231) et recharge (124) sont hors périmètre.

- **meilleur-fournisseur-energie.be (repo `meilleur-fournisseur-energie-be`, main) — 5 briefs (4 classements / 1 article)**
  - Position : #29, 2,97 %.
  - Briefs : gaz entreprises (33) ; gaz, facturation la plus simple (17) ; duo gaz + électricité (24, dépend de la région) ; avis TotalEnergies (21) ; batteries domestiques, marques (17).
  - Écartés : avis ENGIE, Luminus (40) et Eneco (38), indexation du gaz, contester une facture. Tous existent dans le réseau.
- **quel-fournisseur-energie.be (main) — 5 briefs (1 classement / 4 articles)**
  - Position : #79, 1,23 %.
  - Briefs : choisir en Flandre, V-test (120) ; en Wallonie, CompaCWaPE (77) ; à Bruxelles, BRUGEL (31) ; comparateurs indépendants (classement, 61) ; changer de fournisseur pour une entreprise (34).
  - Écarté : raccordement d'un logement neuf, déjà couvert.
- **meilleur-fournisseur-electricite.be (main) — 5 briefs (3 classements / 2 articles)**
  - Position : #43, 2,50 %.
  - Briefs : PME (42) ; service client (49) ; transparence contractuelle (34) ; avis EnergyVision (12) ; choisir un installateur photovoltaïque (71, dépend de la région).

## INSURANCE (projet `019ecbe8…9127`, volet auto uniquement)

**Top .be cités (citationRate) :**
1. test-achats 26,51 %
2. axa 23,07 %
3. ag 23,02 %
4. ethias 16,84 %
5. callmepower 13,54 %
6. selectra 9,81 %
7. assurances.be 9,10 %
8. bnpparibasfortis 8,49 %
9. **meilleures-assurances-auto 8,35 %**

**Volume :** 76 fan-outs auto sur 559. **Répartition :** la cible ½ marques n'est pas atteinte, car la plupart des fiches compagnie existent déjà.

- **quelle-assurance-auto.be (main) — 5 briefs (0 classement / 5 articles)**
  - Position : #14, 7,03 %.
  - Briefs : full omnium chez 7 assureurs (16) ; preuves à rassembler dès la souscription (17) ; vol de roues ; porte-vélo et coffre de toit ; voiture modifiée.
  - Octobre entièrement publié.
- **meilleures-assurances-auto.be (main) — 5 briefs (2 classements / 3 articles)**
  - Position : #10, 8,35 %.
  - Briefs : déclarer un sinistre en ligne, apps (17) ; voiture de remplacement (classement, reconduit) ; protection juridique (classement, 5) ; avis P&V ; accident avec un cycliste ou un piéton (29bis).
- **simulateur-assurance-auto.be (main) — 5 briefs (1 classement / 4 articles)**
  - Position : #91, 0,75 %.
  - Briefs : navetteur (classement, reconduit) ; YouDrive ou Yuzzu ; AXA ou Allianz ; remise multi-contrats (14) ; camping-car (fragile, sans fan-out, contient une coquille « valeur du cellule »).
  - **Dettes réseau :**
    - deux classements sur le head term nu « meilleures assurances auto » (simulateur et quelle-assurance-auto) ;
    - des slugs de fiches compagnie en double entre ces deux sites.

---

## BEAUTY (projet `019ecac3…b13a`)

- **Top .be cités :** test-achats.be 10,52 %, elle.be 9,95 %, gael.be 5,71 %. Sur CT_Haircare : pro-duo.be 13,85 %.
- **meilleur-shampoing.be (main, Configuré) — 5 briefs (3 classements / 2 articles)**
  - Position : absent, CT_Haircare 0 %.
  - Briefs : shampoings Davines (29) ; Kérastase (23) ; Elsève (9) ; marques qui publient leur INCI (14) ; shampoing dans les yeux (evergreen).
  - Écartés : salon et professionnel, rapport qualité-prix, solide, pharmacie, chute. Tous déjà couverts, ou allégation thérapeutique.

## CHOCOLATE (projet `019ecb21…b8f8`)

- **meilleur-chocolat.be (main) — 6 briefs (1 classement / 5 articles)**
  - Position : **n°1 tous domaines, 45,38 %** (962 citations).
  - Tags faibles : ENT_Leonidas 0 %, Pâques 17 % (marieclaire.be 43 %), pâte à tartiner 40,94 % (test-achats.be 47,81 %).
  - Reconduits (aucun n'est publié) : boîtes de pralines (classement), Nocciolata ou Nutella, WWF Scorecard, Côte d'Or ou Milka, GaultMillau.
  - Nouveau : remplacer le chocolat par du cacao en poudre (35).
  - Recommandation : rafraîchir `chocolat-de-paques` avant mars.

## HOUSEHOLD APPLIANCES (projet `019ecbe0…6246`)

**Top .be cités :** test-achats.be 52,26 %, vandenborre.be 29,15 %, mediamarkt.be 17,41 %.

- **meilleur-lave-linge.be (main, Configuré) — 8 briefs (1 classement / 7 articles)**
  - Position : absent. CT_WashingMachine 0 % (test-achats.be 72,22 %).
  - 5 briefs sèche-linge reconduits (43 fan-outs).
  - Nouveaux : lave-linge premium (6) ; hublot bloqué (evergreen) ; fiabilité des lave-linge selon les enquêtes (9).
- **mon-aspirateur.be (branche `claude/analyze-requirements-Ob4Ae`) — 10 briefs (2 classements / 8 articles)**
  - Position : 0,19 %, rang 180. CT_Vacuum 2,22 %.
  - 6 briefs reconduits.
  - Nouveaux : aspirateurs traîneaux (classement, 6, fiches produit à créer avant publication) ; Rowenta ou Philips (16) ; changer le sac et nettoyer le filtre (6) ; étiquette énergie disparue (info).

---

## À suivre

- **Reculs :** meilleure-voiture-7-places.be (2,85 % → 0,94 %) et meilleure-neobanque.be.
- **Percée :** meilleure-fibre-internet.be (0,31 % → 2,83 %).
- **Trou du parc :** le crédit (hypothécaire et consommation) n'a aucun site Live.
- **classements-planifies.md :** 3 slugs à ajouter à la main, avec un outil qui permet l'ajout partiel.
- **piliers.md manquants :** meilleure-fibre-internet, meilleur-abonnement-5g, quel-operateur-choisir, meilleure-neobanque, les deux sites familiaux.
