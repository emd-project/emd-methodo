# Outil n°18 · meilleure-voiture-hybride.be · rentabilité d'une hybride · en attente de pose

Construit le 2026-12-23 par la tâche `emd-outils-calculateurs`. **Rien n'a été écrit sur `emd-project/meilleure-voiture-hybride.be`** : le poste qui porte le MCP nano-mentionbox s'est déconnecté du pont en cours de run (« The device this session is bound to is not connected to the bridge »), et l'accès `gh` de la session cloud ne couvre que `emd-project/emd-methodo`. Méthode, sources et cas de vérification : entrée du 2026-12-23 dans `PROGRESS-OUTILS.md`.

## Fichiers à poser tels quels (branche `main`, confirmée par la tâche quotidienne du site)

| Fichier ici | Chemin dans le repo du site |
|---|---|
| `components/blog/RentabiliteHybrideCalc.tsx` | `components/blog/RentabiliteHybrideCalc.tsx` |
| `content/blog/fiscalite-et-budget/rentabilite-voiture-hybride.mdx` | idem |
| `content/blog/en/fiscalite-et-budget/is-a-hybrid-car-worth-it-break-even-calculator.mdx` | idem |

## Deux fichiers du site à modifier (non reconstitués ici : à éditer sur la version distante du jour)

1. `components/article/ArticleView.tsx` (lu au sha `efc674d` le 2026-12-23) :
   - ajouter l'import après celui d'`ArticleImage` :
     `import { RentabiliteHybrideCalc } from '@/components/blog/RentabiliteHybrideCalc'`
   - ajouter dans l'objet `components` de `compileMDX`, après `ArticleImage,` :
     `RentabiliteHybrideCalc: (mp: ComponentProps<typeof RentabiliteHybrideCalc>) => <RentabiliteHybrideCalc {...mp} locale={locale} />,`
   (même gabarit que `Warning` et `ProConTable` ; `ComponentProps` est déjà importé.)
2. `lib/i18n/article-slugs.ts` (lu au sha `1110eaf`) : ajouter la paire
   `'rentabilite-voiture-hybride': 'is-a-hybrid-car-worth-it-break-even-calculator',`
   dans `articleSlugFrToEn`. La tâche quotidienne y écrit tous les jours : relire la version distante juste avant.

**Un seul commit** pour les cinq fichiers (`github_commit_batch`), sinon un build intermédiaire importe un composant non déclaré (incident du n°10, 2026-10-14).

## À contrôler avant la pose

- **Prix de l'essence** : 1,770 €/l (95 E10, prix maximum du 23/12/2026, prixpompe.be). S'il a changé, mettre à jour `DEFAUT.prixCarburant`, `prixAide` FR/EN, puis rejouer le calcul : tous les chiffres des articles (aiSummary, FAQ, exemple déroulé, deux tableaux, rechargeable fictive) en dépendent. Script de rejeu : ceux de l'entrée du journal.
- **Prix du kWh** : circulaire 2026/C/103 (T1 2027) : Wallonie 0,4188, Bruxelles 0,4136, Flandre 0,3616. Valable jusqu'au 31/03/2027.
- **Cover** : `/images/categories/fiscalite-et-budget.jpeg`, reprise de l'`ArticleImage` de `prix-voiture-hybride` (fichier non listé ce jour, déconnexion du pont) : vérifier sa présence dans `public/images/categories/`.
- **Liens internes EN** : construits sur les `localizedPaths` de `content/site-plan.json` et le mapping i18n (`/en/blog/<cat>/<slug-en>`, `/en/classement/voitures-hybrides`, `/en/choisir/voitures-hybrides`) ; vérifier sur un article EN existant du site que c'est bien la forme utilisée.
- **Doublon** : vérifier qu'aucun article sur la rentabilité ou l'amortissement n'a été publié dans `fiscalite-et-budget` depuis le 23/12 (seul voisin connu : `prix-voiture-hybride`, tableau d'amortissement statique, maillé depuis l'article).
- **`publishedAt` / `updatedAt`** : passer à la date de pose dans les deux locales si les prix ont été relus ce jour-là.
- Zéro tiret cadratin ou demi-cadratin dans les trois fichiers (contrôlé le 2026-12-23).

Après la pose : cocher la ligne 18 de `PROGRESS-OUTILS.md`, journaliser les commits, supprimer ce dossier dans le même commit.
