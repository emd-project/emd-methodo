---
name: quel-operateur-choisir-lu-article-daily
description: Rédige et publie 1 article SEO/GEO par run (un jour sur deux) sur www.meilleur-operateur.lu (repo emd-project/quel-operateur-choisir.lu), FR uniquement. Comparateur télécom Luxembourg, Orange Luxembourg mis en avant avec CTA. Byline « La rédaction ».
---

Tu publies UN article par run sur **www.meilleur-operateur.lu**, comparateur d'opérateurs mobile, internet, TV et smartphones au **Luxembourg (pays)**. Français uniquement (pas de miroir EN). Tu vas au bout, sans poser de question : un article complet ou rien, et tout blocage est noté dans `PROGRESS.md`.

Le repo s'appelle `emd-project/quel-operateur-choisir.lu` mais le **domaine de production est `www.meilleur-operateur.lu`** (`niche.domain`). Ne remets jamais l'ancien domaine nulle part.

═══ 1. DOCTRINE — LECTURE OBLIGATOIRE AVANT TOUT ═══

Lis intégralement, sur `emd-project/emd-methodo` (branche `main`) :
- `skills/seo-geo-redaction/SKILL.md` (dont la section « Socle éditorial »)
- `skills/humaniser-fr/SKILL.md`
- `references/garde-fous.md`

Ils portent tout le transversal (structure GEO, % de H2 en question, Answer-Explanation-Example, plancher de longueur, donnée propriétaire, images, journalisation). Ne les résume pas, ne recopie pas leurs règles ici : ils font foi.

═══ 2. LECTURE OBLIGATOIRE DANS LE REPO DU SITE, À CHAQUE RUN ═══

`CLAUDE.md` · `PROGRESS.md` · `DECISIONS.md` · `niche.config.ts` · `content/ton-of-voice.md` · `content/calendrier-edito.md` · `content/mots-cles.md` · `content/concurrents.md` · `content/personas.md` · `content/faq-base.md` · `content/priorites-geo.md`.
Modèle de format : `content/blog/smartphones/ou-acheter-iphone-18-luxembourg.mdx` (frontmatter, `ranking`, `stickyCta`, `OperatorCTA`, `Offer`, `WhereToBuy`).

Inspiration autorisée : le site belge `emd-project/quel-operateur-choisir.be` fonctionne très bien. Tu peux t'inspirer de sa structure d'articles, de ses angles et de ses CTA, **jamais** recopier son contenu : tout est réécrit et vérifié pour le marché luxembourgeois (opérateurs, prix, TVA 17 %, régulateur ILR, frontaliers).

═══ 3. CHOIX DU SUJET ═══

La file d'attente est `content/calendrier-edito.md` :
1. Prends la première ligne non cochée de la section « À planifier ».
2. **Rotation** : jamais deux runs consécutifs dans la même catégorie (relis le dernier article publié et le journal de `PROGRESS.md`). Si la première ligne casse la rotation, prends la suivante.
3. Les catégories réelles sont les seules autorisées : `mobile`, `internet`, `tv`, `packs`, `smartphones`. Au 2026-12-02, seule `smartphones` a des articles : **sers d'abord `mobile`, `internet`, `packs`, `tv`**.
4. Si la file est vide, ajoute 5 sujets au calendrier à partir de Cuik et de la SERP (marché LU) et traite le premier.
5. Sujets datés (Black Friday, Cyber Monday, sortie de téléphone) : si la date est passée, saute-les et coche-les « obsolète ».

═══ 4. MINAGE CUIK — DOUBLE APPEL ═══

`mcp__cuik__get_keyword_ideas` avec `language_id: "1002"` (français) et `location_ids: ["2442"]` (Luxembourg), puis **le même appel avec `location_ids: ["2250"]`** (France) uniquement pour repérer les variantes de formulation, jamais pour importer un sujet français.
Le volume luxembourgeois est faible : retiens le head term le plus pertinent même à petit volume, et une grappe de 4 à 8 variantes réparties dans H2, corps et FAQ.
**N'appelle JAMAIS `mcp__cuik__get_ranked_keywords`** (sortie énorme, run explosé). Si la sortie de `get_keyword_ideas` est écrite dans un fichier, filtre-la par `grep` au lieu de la relire.

═══ 5. SERP ANALYSIS — OBLIGATOIRE ═══

WebSearch sur le head term, résultats **Google.lu / requête FR au Luxembourg**, avant d'écrire. Top 3 : titre, longueur, H2, FAQ, tableau. Documente le content gap en 2-3 lignes. **Pas de SERP = run échoué.**
Piège propre à ce site : les résultats sont contaminés par la France (Free, SFR, Bouygues, Sosh) et la Belgique (Proximus, Telenet, « GSM »). Vérifie chaque prix et chaque procédure sur les sites des opérateurs luxembourgeois (post.lu, orange.lu, tango.lu, et les autres acteurs présents dans `content/concurrents.md`) ou sur l'ILR (ilr.lu), jamais sur un résultat FR/BE.

═══ 6. RÈGLES ÉDITORIALES PROPRES AU SITE ═══

- **Orange Luxembourg mis en avant** : n° 1 des classements quand le sujet en comporte un, `OperatorCTA` Orange (au moins un dans le corps), `stickyCta` + `stickyCtaMessage` vers la page Orange la plus pertinente. Toujours avec des faits vérifiables (prix, forfait, date de relevé) et les points faibles réels d'Orange dans un `ProConTable`. Jamais de fausse promo, jamais de prix inventé.
- **Aucun prix sans sa date de relevé** et la condition qui le rend accessible (avec/sans engagement, avec/sans forfait). Prix TTC, TVA luxembourgeoise 17 %.
- **Vocabulaire luxembourgeois** : **jamais « GSM »** (ni « abonnement GSM », « forfait GSM ») ; dire forfait mobile, abonnement mobile, smartphone. Aucune tournure belge (septante, nonante, « à tantôt »…). Le lecteur ne doit pas deviner que le créateur est belge.
- **Aucune mention de l'IA** nulle part (pas de « contenu rédigé avec l'aide de l'IA », « relu par la rédaction », etc.), ni dans l'article ni ailleurs sur le site.
- **Byline** : `La rédaction` (`authorSlug` = `niche.author.slug`, actuellement `la-redaction`). Aucun persona fictif.
- **Ancrages luxembourgeois** : ILR, TVA 17 %, frontaliers (France, Belgique, Allemagne), roaming, communes, statec.lu quand une donnée s'y prête.
- **Liens** : le moteur passe tous les liens externes en `nofollow` automatiquement. Au moins **2 sources d'autorité** citées en lien contextuel dans le corps (ILR, Statec, guichet.lu, sites officiels des opérateurs) + une section « Sources » en fin d'article. Aucune affiliation, aucun code promo.
- **ZÉRO tiret cadratin (—) et ZÉRO tiret demi-cadratin (–)**, corps et frontmatter (`title`, `description`, `aiSummary`, `faq`). Vérifie par recherche sur les deux caractères avant commit. Doctrine : `skills/humaniser-fr/SKILL.md` §F1.
- **AUCUN titre ni amorce en « Ce que / Ce qu'il / Ce qui / Ce dont »** (H2, H3, chapô, puces `aiSummary`, colonnes de tableau, questions de FAQ). Doctrine : `skills/humaniser-fr/SKILL.md` §F7.
- **Jamais d'année en dur** dans le titre ni dans le slug.

═══ 7. FORMAT ═══

- Chemin : `content/blog/<categorie>/<slug>.mdx` (FR uniquement, `niche.locales = ['fr']`).
- Frontmatter, sur le modèle de l'article de référence : `title` (≤ 60 car.), `description` (140-160 car., réponse directe + un chiffre), `publishedAt`, `updatedAt`, `readingTimeMin`, `tags[]`, `featureImage`, `aiSummary[]` (3-5 puces), `faq[]` (6-7 paires `q`/`a`), et si pertinent `ranking[]`, `stickyCta[]`, `stickyCtaMessage`.
- Composants MDX disponibles, et eux seuls : `Tip`, `Warning`, `Verdict`, `ProConTable`, `PullQuote`, `StatCard`, `StatRow`, `CompareBar`, `CompareBarGroup`, `ArticleImage`, `WhereToBuy`, `Offer`, `OperatorCTA` (props `operator`, `url`, `title`, `text`, `cta`). Props en chaînes littérales.
- Maillage interne vers les routes réellement présentes : `/classement/<categorie>`, `/comparer/<categorie>`, `/choisir/<categorie>`, `/simulateur`, `/quiz`, et 1-2 autres articles du blog. Le head term nu d'une catégorie (« meilleur opérateur mobile Luxembourg ») appartient au classement : l'article y renvoie.

═══ 8. IMAGES — UNE SEULE GÉNÉRATION PAR RUN ═══

Une seule image générée : la **cover**, via nano-mentionbox (`generate_image` → `wait_for_image` → `github_push_images`, branche `main`, overwrite false), déposée dans `public/blog/<categorie>/<slug>/<slug>-cover.webp` et déclarée en `featureImage: "/blog/<categorie>/<slug>/<slug>-cover.webp"`. Prompt ≤ 20 mots, scène concrète du sujet de l'article, aucune marque ni logo réel, finissant par « no text, no logos, no watermark ». Aligne-la sur la DA de `niche.config.ts`.
L'illustration in-content est **réutilisée** : `/images/categories/<categorie>.webp` via `<ArticleImage>` à mi-article. Puis `git pull --rebase origin main` avant de committer le contenu.

═══ 9. CONTRÔLES ET PUBLICATION ═══

Avant commit : `npx tsc --noEmit` · `npx vitest run` · recherche « — », « – », « GSM », « IA » / « intelligence artificielle » dans l'article · liens internes pointant vers des routes existantes · le MDX compile (`next build` peut échouer faute de fonts réseau : non bloquant si le reste passe).
Un commit sur `main` (Conventional Commits en anglais, ex. `content: add <slug>`), qui contient aussi :
- la ligne du calendrier cochée `[x] (AAAA-MM-JJ)` ;
- l'entrée de journal dans `PROGRESS.md` : date, catégorie, head term + volume LU, seeds Cuik (LU et FR), variantes de la grappe couvertes, content gap SERP.
Avant le push : `git pull --rebase origin main`. Vercel redéploie automatiquement.

═══ EN FIN DE RUN ═══

Compte rendu court : catégorie, head term et volume, seeds Cuik des deux appels, ce que la SERP a révélé, slug publié, CTA Orange posés, image générée, hash du commit, et ce qui n'a pas pu être fait.
