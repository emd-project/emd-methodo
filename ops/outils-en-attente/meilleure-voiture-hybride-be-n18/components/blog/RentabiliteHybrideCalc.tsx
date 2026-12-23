'use client'

/**
 * RentabiliteHybrideCalc : au bout de combien d'années et de kilomètres le surcoût
 * d'une hybride est-il remboursé par le carburant économisé, face à la version
 * essence équivalente ? Une seule architecture à la fois : MHEV, HEV ou PHEV.
 *
 * Îlot client isolé, appelé depuis le MDX via la map de components/article/ArticleView.tsx
 * (comme Warning ou ProConTable, avec la prop `locale`). 100 % token-driven, zéro
 * dépendance, zéro appel réseau, zéro stockage navigateur : le calcul se fait dans le
 * navigateur à partir des valeurs saisies par le lecteur.
 *
 * MODÈLE DE CALCUL (sur douze mois)
 * ---------------------------------
 *  k = 1 + écart réel/homologué (en %)
 *  Ce = consommation homologuée de la version essence × k
 *  Ch = consommation homologuée de l'hybride × k
 *       (MHEV et HEV : valeur mixte ; PHEV : valeur batterie vide, dite « en maintien de charge »)
 *  Gain mixte réel G = Ce − Ch, en l/100 km.
 *  Répartition par terrain : le cycle WLTP mixte fait 33,74 % de sa distance dans ses
 *  phases lente et moyenne (3,095 + 4,756 km sur 23,266 km). Hors de ces phases, une
 *  hybride ne garde qu'une part r de son gain urbain. Gain sur le profil du lecteur :
 *  Gp = G × (u + (1 − u) × r) / (u0 + (1 − u0) × r), u = part urbaine saisie, u0 = 0,3374.
 *  Consommation thermique de l'hybride sur ce profil : Ch' = Ce − Gp.
 *  MHEV, HEV : coût hybride = Ch' × km / 100 × prix du litre.
 *  PHEV : coût hybride = (1 − e) × km / 100 × Ch' × prix du litre
 *                      + e × km / 100 × kWh aux 100 km × prix du kWh, e = part électrique.
 *         Sans possibilité de brancher à domicile, AUCUNE économie n'est calculée.
 *  Économie annuelle = coût essence − coût hybride.
 *  Années avant amortissement = surcoût / économie ; kilomètres = années × km par an.
 *  Coût cumulé à N ans : essence = N × coût essence ; hybride = surcoût + N × coût hybride.
 *
 * SOURCES DES VALEURS PAR DÉFAUT (relues le 23/12/2026)
 * -----------------------------------------------------
 *  Écart réel/homologué 23,7 % : Commission européenne, SWD(2024) 59 du 18 mars 2024,
 *    voitures essence immatriculées en 2021, groupe « ICEV/NOVC-HEV » (essence et
 *    hybrides non rechargeables confondues). Rechargeables essence : 238,1 % (contrôle).
 *  Part du gain conservée hors ville 21 % : US EPA, fueleconomy.gov, Toyota Corolla 2023,
 *    2.0 essence 32/41 mpg ville/route contre Corolla Hybrid 53/46 mpg.
 *  Phases du cycle WLTP : règlement (UE) 2017/1151, annexe XXI, sous-annexe 1, classe 3.
 *  Prix du litre 1,770 € : prix maximum officiel de l'essence 95 E10 au 23/12/2026.
 *  Prix du kWh par Région : montant forfaitaire maximal du 1er trimestre 2027,
 *    circulaire 2026/C/103 (Wallonie 41,88 c, Bruxelles 41,36 c, Flandre 36,16 c).
 *  Exemple préchargé : Renault Clio E-Tech full hybrid 160 (HEV) contre Clio TCe 115 EDC,
 *    3,9 et 5,1 l/100 km WLTP (liste de prix Renault du 3 novembre 2026), surcoût de
 *    2 200 € relevé sur renault.be le 2 novembre 2026.
 */

import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'

/* ── Calcul pur (exporté pour vérification) ─────────────────────────────── */

export type Hybridation = 'MHEV' | 'HEV' | 'PHEV'

export type Entrees = {
  surcout: number
  kmAn: number
  /** Part des kilomètres en ville et en périphérie, en %. */
  partUrbaine: number
  consoEssence: number
  /** MHEV, HEV : valeur mixte ; PHEV : valeur batterie vide. */
  consoHybride: number
  prixCarburant: number
  type: Hybridation
  /** Écart entre usage réel et valeur homologuée, en %. */
  ecart: number
  /** Part du gain urbain conservée hors ville, en %. */
  retention: number
  /** PHEV : branchement possible à domicile. null = non répondu. */
  branche: boolean | null
  /** PHEV : part des kilomètres faits en électrique, en %. */
  partElectrique: number
  /** PHEV : kWh aux 100 km en électrique, pris à la prise. */
  kwh100: number
  prixKwh: number
  detention: number
}

/** Phases lente et moyenne du WLTP classe 3 : (3,095 + 4,756) / 23,266 km. */
export const PART_URBAINE_WLTP = 7.851 / 23.266

export type Resultat =
  | { statut: 'question' }
  | { statut: 'nonBranche'; consoEssenceReelle: number }
  | {
      statut: 'calcule'
      consoEssenceReelle: number
      consoHybrideReelle: number
      gainProfil: number
      coutEssence: number
      coutHybride: number
      economie: number
      annees: number | null
      km: number | null
      amorti: boolean
      cumul5: { essence: number; hybride: number }
      cumul10: { essence: number; hybride: number }
      /** PHEV : litres brûlés en moyenne aux 100 km, tous kilomètres confondus. */
      litresMoyens: number
    }

const r2 = (n: number) => Math.round(n * 100) / 100

export function calculer(x: Entrees): Resultat {
  const k = 1 + x.ecart / 100
  const ce = x.consoEssence * k
  if (x.type === 'PHEV' && x.branche === null) return { statut: 'question' }
  if (x.type === 'PHEV' && x.branche === false) return { statut: 'nonBranche', consoEssenceReelle: r2(ce) }

  const ch = x.consoHybride * k
  const g = ce - ch
  const u = Math.min(1, Math.max(0, x.partUrbaine / 100))
  const r = Math.min(1, Math.max(0, x.retention / 100))
  const terrain = (u + (1 - u) * r) / (PART_URBAINE_WLTP + (1 - PART_URBAINE_WLTP) * r)
  const gp = g * terrain
  const chp = ce - gp
  const cent = x.kmAn / 100

  const coutEssence = ce * cent * x.prixCarburant
  let coutHybride: number
  let litresMoyens: number
  if (x.type === 'PHEV') {
    const e = Math.min(1, Math.max(0, x.partElectrique / 100))
    coutHybride = (1 - e) * cent * chp * x.prixCarburant + e * cent * x.kwh100 * x.prixKwh
    litresMoyens = (1 - e) * chp
  } else {
    coutHybride = chp * cent * x.prixCarburant
    litresMoyens = chp
  }
  const economie = coutEssence - coutHybride
  const annees = economie > 0 ? x.surcout / economie : null
  return {
    statut: 'calcule',
    consoEssenceReelle: r2(ce),
    consoHybrideReelle: r2(chp),
    gainProfil: r2(gp),
    coutEssence: r2(coutEssence),
    coutHybride: r2(coutHybride),
    economie: r2(economie),
    annees: annees === null ? null : Math.round(annees * 10) / 10,
    km: annees === null ? null : Math.round((annees * x.kmAn) / 100) * 100,
    amorti: annees !== null && annees <= x.detention,
    cumul5: { essence: r2(5 * coutEssence), hybride: r2(x.surcout + 5 * coutHybride) },
    cumul10: { essence: r2(10 * coutEssence), hybride: r2(x.surcout + 10 * coutHybride) },
    litresMoyens: r2(litresMoyens),
  }
}

/* ── Formatage déterministe (pas d'Intl : rendu serveur et client identiques) ── */

function nombre(n: number, dec: number, locale: string): string {
  const [ent, d] = Math.abs(n).toFixed(dec).split('.')
  const sep = locale === 'en' ? ',' : ' '
  const groupes = ent.replace(/\B(?=(\d{3})+(?!\d))/g, sep)
  const signe = n < 0 ? '-' : ''
  if (!d) return `${signe}${groupes}`
  return `${signe}${groupes}${locale === 'en' ? '.' : ','}${d}`
}
function montant(n: number, locale: string): string {
  return locale === 'en' ? `€${nombre(n, 0, locale)}` : `${nombre(n, 0, locale)} €`
}

/* ── Régions : prix du kWh par défaut ───────────────────────────────────── */

type Region = 'wallonie' | 'bruxelles' | 'flandre'
const PRIX_KWH: Record<Region, string> = { wallonie: '0.4188', bruxelles: '0.4136', flandre: '0.3616' }

/* ── Textes ─────────────────────────────────────────────────────────────── */

const FR = {
  eyebrow: 'Calculateur',
  titre: 'Au bout de combien de temps votre hybride est-elle amortie ?',
  intro:
    'Saisissez le surcoût de la version hybride par rapport à la même voiture en essence, les deux consommations homologuées (certificat de conformité ou liste de prix) et vos kilomètres. Le calcul passe des valeurs du catalogue à une consommation réelle, puis donne l’économie par an et le seuil d’amortissement.',
  voiture: 'Les deux versions',
  usage: 'Votre usage',
  type: 'Type d’hybridation',
  types: { MHEV: 'MHEV, hybride légère 48 V', HEV: 'HEV, hybride complète', PHEV: 'PHEV, hybride rechargeable' } as Record<Hybridation, string>,
  surcout: 'Surcoût à l’achat de l’hybride (€)',
  surcoutAide: 'Prix de l’hybride moins prix de la version essence de même finition, et si possible de même boîte.',
  consoEssence: 'Consommation homologuée de la version essence (l/100 km)',
  consoHybride: 'Consommation homologuée de l’hybride (l/100 km)',
  consoPhev: 'Consommation homologuée batterie vide de la rechargeable (l/100 km)',
  consoPhevAide: 'Valeur « en maintien de charge » du certificat de conformité, pas la valeur pondérée de la brochure.',
  km: 'Kilomètres par an',
  urbaine: 'Part de vos kilomètres en ville et en périphérie (%)',
  urbaineAide: 'Le cycle d’homologation en compte 34 %. Bouchons du ring compris.',
  prix: 'Prix du litre d’essence (€)',
  prixAide: 'Prix maximum officiel du 95 E10 au 23/12/2026 : 1,770 €.',
  detention: 'Durée de détention prévue (années)',
  brancheQ: 'Pouvez-vous brancher la voiture chez vous ?',
  oui: 'Oui',
  non: 'Non',
  partElec: 'Part de vos kilomètres en électrique (%)',
  partElecAide: '43 % : part déduite des relevés de conducteurs de Kia Niro rechargeable (septembre 2026). 100 % seulement si chaque trajet tient dans l’autonomie.',
  kwh: 'Consommation électrique à la prise (kWh/100 km)',
  kwhAide: 'Hypothèse : 11,1 kWh pour 65 km d’autonomie homologuée (Kia Niro rechargeable), plus 10 % de pertes à la charge.',
  region: 'Région du compteur',
  regions: { wallonie: 'Wallonie', bruxelles: 'Bruxelles', flandre: 'Flandre' } as Record<Region, string>,
  prixKwh: 'Prix du kWh (€)',
  prixKwhAide: 'Montant forfaitaire maximal du 1er trimestre 2027, circulaire 2026/C/103.',
  coefs: 'Coefficients du calcul (modifiables)',
  ecart: 'Écart entre usage réel et valeur homologuée (%)',
  ecartAide:
    '23,7 % : Commission européenne, rapport du 18 mars 2024 sur les voitures essence immatriculées en 2021. Ce groupe mêle essence, hybrides légères et hybrides complètes : la Commission ne publie pas d’écart par architecture.',
  ecartPhevAide:
    'Appliqué ici à la valeur batterie vide. Pour mémoire, la même Commission relève 3,38 fois la valeur pondérée sur les rechargeables essence de 2021 (238,1 % d’écart).',
  retention: 'Part du gain urbain conservée hors ville (%)',
  retentionAide:
    '21 % : écart ville et route des valeurs officielles américaines (EPA) de la Toyota Corolla 2023, 2.0 essence contre 1.8 Hybrid. Ordre de grandeur, à baisser pour beaucoup d’autoroute à 120 km/h.',
  reset: 'Revenir à l’exemple (Clio E-Tech 160)',
  resultat: 'Résultat',
  question: 'Répondez d’abord à la question sur le branchement : sans elle, aucun calcul honnête n’est possible pour une rechargeable.',
  nonBranche:
    'Pas d’économie à calculer. Une rechargeable qu’on ne branche pas roule batterie vide : elle consomme alors au moins autant qu’une hybride complète, souvent plus à cause du poids de sa batterie, et en pratique plus que la version essence dont elle dérive. Le surcoût de la batterie ne se rembourse jamais. Si la recharge au travail est possible, revenez sur « Oui » et réduisez la part électrique en conséquence.',
  economie: 'Économie par an',
  economieNeg: 'Surcoût de carburant par an',
  amortiEn: 'Amortie en',
  ans: 'ans',
  soit: 'soit',
  kmUnit: 'km',
  amorti: 'Amortie pendant la durée de détention saisie.',
  pasAmorti: 'Pas amortie sur la durée de détention saisie.',
  jamais: 'Jamais amortie : sur ce profil, l’hybride coûte plus cher à rouler que la version essence.',
  conso: 'Consommation réelle estimée',
  essence: 'Essence',
  hybride: 'Hybride',
  litresMoyens: 'litres brûlés en moyenne aux 100 km',
  cumul: 'Coût cumulé, surcoût d’achat et énergie',
  a5: 'À 5 ans',
  a10: 'À 10 ans',
  cumulNote: 'Le prix commun aux deux versions n’est pas compté : seule la différence d’achat l’est.',
  garde:
    'Estimation à partir des montants que vous saisissez. Elle n’intègre ni la taxe de mise en circulation ni la taxe annuelle (régionales), ni l’entretien, ni l’assurance, ni la décote à la revente, ni l’évolution du prix des carburants. Ce n’est ni un devis ni un conseil d’achat : la consommation de votre voiture dépend de votre conduite et de vos trajets.',
}

const EN: typeof FR = {
  eyebrow: 'Calculator',
  titre: 'How long before your hybrid pays for itself?',
  intro:
    'Enter the extra price of the hybrid over the same car with a petrol engine, both type-approval fuel figures (certificate of conformity or price list) and your mileage. The tool turns catalogue values into real-world consumption, then gives the yearly saving and the break-even point.',
  voiture: 'The two versions',
  usage: 'Your driving',
  type: 'Hybrid type',
  types: { MHEV: 'MHEV, 48 V mild hybrid', HEV: 'HEV, full hybrid', PHEV: 'PHEV, plug-in hybrid' },
  surcout: 'Extra purchase price of the hybrid (€)',
  surcoutAide: 'Hybrid price minus the petrol version in the same trim, and ideally with the same gearbox.',
  consoEssence: 'Type-approval consumption of the petrol version (l/100 km)',
  consoHybride: 'Type-approval consumption of the hybrid (l/100 km)',
  consoPhev: 'Type-approval consumption of the plug-in with an empty battery (l/100 km)',
  consoPhevAide: '“Charge-sustaining” value on the certificate of conformity, not the weighted value in the brochure.',
  km: 'Kilometres per year',
  urbaine: 'Share of your kilometres in town and suburbs (%)',
  urbaineAide: 'The type-approval cycle counts 34%. Ring-road traffic jams included.',
  prix: 'Price of a litre of petrol (€)',
  prixAide: 'Official maximum price of 95 E10 on 23/12/2026: €1.770.',
  detention: 'Planned ownership (years)',
  brancheQ: 'Can you plug the car in at home?',
  oui: 'Yes',
  non: 'No',
  partElec: 'Share of your kilometres driven on electricity (%)',
  partElecAide: '43%: share derived from owner logs of the Kia Niro plug-in (September 2026). 100% only if every trip fits in the electric range.',
  kwh: 'Electricity use at the socket (kWh/100 km)',
  kwhAide: 'Assumption: 11.1 kWh for 65 km of type-approval range (Kia Niro plug-in), plus 10% charging losses.',
  region: 'Region of your meter',
  regions: { wallonie: 'Wallonia', bruxelles: 'Brussels', flandre: 'Flanders' },
  prixKwh: 'Price per kWh (€)',
  prixKwhAide: 'Maximum flat amount for Q1 2027, circular 2026/C/103.',
  coefs: 'Calculation coefficients (editable)',
  ecart: 'Gap between real-world use and type-approval value (%)',
  ecartAide:
    '23.7%: European Commission report of 18 March 2024 on petrol cars registered in 2021. That group mixes petrol cars, mild hybrids and full hybrids: the Commission publishes no gap for each architecture.',
  ecartPhevAide:
    'Applied here to the empty-battery value. For reference, the same Commission measured 3.38 times the weighted value on 2021 petrol plug-ins (a 238.1% gap).',
  retention: 'Share of the town saving kept outside town (%)',
  retentionAide:
    '21%: town and highway gap in the official US (EPA) figures of the 2023 Toyota Corolla, 2.0 petrol against 1.8 Hybrid. An order of magnitude; lower it for a lot of motorway at 120 km/h.',
  reset: 'Back to the example (Clio E-Tech 160)',
  resultat: 'Result',
  question: 'Answer the charging question first: without it, no honest calculation is possible for a plug-in hybrid.',
  nonBranche:
    'No saving to calculate. A plug-in that is never plugged in runs on an empty battery: it then uses at least as much fuel as a full hybrid, often more because of the battery weight, and in practice more than the petrol version it is based on. The battery premium never pays back. If you can charge at work, switch back to “Yes” and lower the electric share accordingly.',
  economie: 'Saving per year',
  economieNeg: 'Extra fuel cost per year',
  amortiEn: 'Pays back in',
  ans: 'years',
  soit: 'or',
  kmUnit: 'km',
  amorti: 'Pays back within the ownership period you entered.',
  pasAmorti: 'Does not pay back within the ownership period you entered.',
  jamais: 'Never pays back: on this profile, the hybrid costs more to run than the petrol version.',
  conso: 'Estimated real-world consumption',
  essence: 'Petrol',
  hybride: 'Hybrid',
  litresMoyens: 'litres burnt per 100 km on average',
  cumul: 'Cumulative cost, purchase premium and energy',
  a5: 'After 5 years',
  a10: 'After 10 years',
  cumulNote: 'The price shared by both versions is left out: only the purchase difference is counted.',
  garde:
    'Estimate based on the amounts you enter. It leaves out the registration tax and annual road tax (both regional), servicing, insurance, resale value and changes in fuel prices. It is neither a quote nor buying advice: your car’s consumption depends on your driving and your trips.',
}

/* ── État du formulaire (chaînes : la saisie décimale reste libre) ────────── */

type Etat = {
  type: Hybridation
  surcout: string
  consoEssence: string
  consoHybride: string
  kmAn: string
  partUrbaine: string
  prixCarburant: string
  detention: string
  branche: '' | 'oui' | 'non'
  partElectrique: string
  kwh100: string
  region: Region
  prixKwh: string
  ecart: string
  retention: string
}

const DEFAUT: Etat = {
  type: 'HEV',
  surcout: '2200',
  consoEssence: '5.1',
  consoHybride: '3.9',
  kmAn: '15000',
  partUrbaine: '40',
  prixCarburant: '1.77',
  detention: '8',
  branche: '',
  partElectrique: '43',
  kwh100: '19',
  region: 'wallonie',
  prixKwh: PRIX_KWH.wallonie,
  ecart: '23.7',
  retention: '21',
}

const versNombre = (v: string) => {
  const n = parseFloat(v.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

/* ── Styles ─────────────────────────────────────────────────────────────── */

const labelStyle: CSSProperties = { display: 'block', fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }
const aideStyle: CSSProperties = {
  display: 'block', fontFamily: 'var(--next-font-mono), monospace', fontSize: '11px', lineHeight: 1.5,
  fontWeight: 400, color: 'var(--text-muted)', marginTop: 'var(--space-1)',
}
const fieldStyle: CSSProperties = {
  width: '100%', padding: '9px 12px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)',
  background: 'var(--bg-surface)', color: 'var(--text-primary)', fontSize: '15px', fontFamily: 'inherit',
}
const eyebrowStyle: CSSProperties = {
  fontFamily: 'var(--next-font-mono), monospace', fontWeight: 600, fontSize: '11px', letterSpacing: '0.06em',
  textTransform: 'uppercase', color: 'var(--accent-1)', margin: 0,
}
const texte: CSSProperties = { fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }
const chiffre: CSSProperties = {
  fontFamily: 'var(--next-font-display), system-ui, sans-serif', fontWeight: 800, color: 'var(--text-primary)',
  fontVariantNumeric: 'tabular-nums', margin: 0, lineHeight: 1.1,
}
const bloc: CSSProperties = { borderTop: '1px solid var(--border)', marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)' }

/* ── Composant ──────────────────────────────────────────────────────────── */

export function RentabiliteHybrideCalc({ locale = 'fr' }: { locale?: string }) {
  const t = locale === 'en' ? EN : FR
  const [s, setS] = useState<Etat>(DEFAUT)
  const set = <K extends keyof Etat>(k: K, v: Etat[K]) => setS((p) => ({ ...p, [k]: v }))
  const eur = (n: number) => montant(n, locale)
  const phev = s.type === 'PHEV'

  const res = useMemo(
    () =>
      calculer({
        type: s.type,
        surcout: versNombre(s.surcout),
        consoEssence: versNombre(s.consoEssence),
        consoHybride: versNombre(s.consoHybride),
        kmAn: versNombre(s.kmAn),
        partUrbaine: versNombre(s.partUrbaine),
        prixCarburant: versNombre(s.prixCarburant),
        detention: versNombre(s.detention),
        branche: s.branche === '' ? null : s.branche === 'oui',
        partElectrique: versNombre(s.partElectrique),
        kwh100: versNombre(s.kwh100),
        prixKwh: versNombre(s.prixKwh),
        ecart: versNombre(s.ecart),
        retention: versNombre(s.retention),
      }),
    [s],
  )

  const champ = (k: keyof Etat, label: string, aide?: string, step = 'any') => (
    <div style={{ marginBottom: 'var(--space-4)' }}>
      <label style={labelStyle} htmlFor={`rhc-${k}`}>
        {label}
        {aide && <span style={aideStyle}>{aide}</span>}
      </label>
      <input
        id={`rhc-${k}`}
        type="number"
        inputMode="decimal"
        min={0}
        step={step}
        value={s[k] as string}
        onChange={(ev) => set(k, ev.target.value as never)}
        style={fieldStyle}
      />
    </div>
  )

  return (
    <section
      aria-label={t.titre}
      style={{
        margin: 'var(--space-10) 0', border: '1px solid var(--border-strong)', borderTop: '3px solid var(--accent-1)',
        borderRadius: 'var(--radius-sm)', background: 'var(--bg-surface)', padding: 'var(--space-6)',
      }}
    >
      <p style={eyebrowStyle}>{t.eyebrow}</p>
      <p style={{ ...chiffre, fontSize: 'clamp(19px, 3vw, 24px)', lineHeight: 1.25, margin: 'var(--space-2) 0 var(--space-3)' }}>{t.titre}</p>
      <p style={{ ...texte, margin: '0 0 var(--space-6)' }}>{t.intro}</p>

      <form onSubmit={(ev) => ev.preventDefault()} aria-label={t.titre}>
        <div className="rhc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
            <legend style={{ ...eyebrowStyle, marginBottom: 'var(--space-4)' }}>{t.voiture}</legend>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <label style={labelStyle} htmlFor="rhc-type">{t.type}</label>
              <select id="rhc-type" value={s.type} onChange={(ev) => set('type', ev.target.value as Hybridation)} style={fieldStyle}>
                {(['MHEV', 'HEV', 'PHEV'] as const).map((h) => (
                  <option key={h} value={h}>{t.types[h]}</option>
                ))}
              </select>
            </div>
            {champ('surcout', t.surcout, t.surcoutAide, '100')}
            {champ('consoEssence', t.consoEssence)}
            {champ('consoHybride', phev ? t.consoPhev : t.consoHybride, phev ? t.consoPhevAide : undefined)}
          </fieldset>
          <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
            <legend style={{ ...eyebrowStyle, marginBottom: 'var(--space-4)' }}>{t.usage}</legend>
            {champ('kmAn', t.km, undefined, '1000')}
            {champ('partUrbaine', t.urbaine, t.urbaineAide, '5')}
            {champ('prixCarburant', t.prix, t.prixAide)}
            {champ('detention', t.detention, undefined, '1')}
          </fieldset>
        </div>

        {phev && (
          <fieldset style={{ border: 0, padding: 0, margin: 'var(--space-2) 0 0', minWidth: 0, ...bloc }}>
            <legend style={{ ...labelStyle, color: 'var(--accent-1)' }}>{t.brancheQ}</legend>
            <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              {(['oui', 'non'] as const).map((v) => (
                <label key={v} style={{ ...labelStyle, display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer', marginBottom: 0 }}>
                  <input
                    type="radio"
                    name="rhc-branche"
                    checked={s.branche === v}
                    onChange={() => set('branche', v)}
                    style={{ accentColor: 'var(--accent-1)', width: '16px', height: '16px' }}
                  />
                  {v === 'oui' ? t.oui : t.non}
                </label>
              ))}
            </div>
            {s.branche === 'oui' && (
              <div className="rhc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
                <div>
                  {champ('partElectrique', t.partElec, t.partElecAide, '5')}
                  {champ('kwh100', t.kwh, t.kwhAide)}
                </div>
                <div>
                  <div style={{ marginBottom: 'var(--space-4)' }}>
                    <label style={labelStyle} htmlFor="rhc-region">{t.region}</label>
                    <select
                      id="rhc-region"
                      value={s.region}
                      onChange={(ev) => {
                        const r = ev.target.value as Region
                        setS((p) => ({ ...p, region: r, prixKwh: PRIX_KWH[r] }))
                      }}
                      style={fieldStyle}
                    >
                      {(['wallonie', 'bruxelles', 'flandre'] as const).map((r) => (
                        <option key={r} value={r}>{t.regions[r]}</option>
                      ))}
                    </select>
                  </div>
                  {champ('prixKwh', t.prixKwh, t.prixKwhAide)}
                </div>
              </div>
            )}
          </fieldset>
        )}

        <details style={bloc} open>
          <summary style={{ ...eyebrowStyle, cursor: 'pointer', marginBottom: 'var(--space-4)' }}>{t.coefs}</summary>
          <div className="rhc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', alignItems: 'start' }}>
            {champ('ecart', t.ecart, phev ? `${t.ecartAide} ${t.ecartPhevAide}` : t.ecartAide)}
            {champ('retention', t.retention, t.retentionAide, '1')}
          </div>
        </details>

        <button
          type="button"
          onClick={() => setS(DEFAUT)}
          style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
        >
          {t.reset}
        </button>
      </form>

      {/* ── Résultat ── */}
      <div aria-live="polite" style={{ ...bloc, marginTop: 'var(--space-6)', paddingTop: 'var(--space-5)' }}>
        <p style={eyebrowStyle}>{t.resultat}</p>

        {res.statut === 'question' && <p style={{ ...texte, fontWeight: 600, marginTop: 'var(--space-3)' }}>{t.question}</p>}

        {res.statut === 'nonBranche' && (
          <p
            role="alert"
            style={{
              ...texte, fontWeight: 600, color: 'var(--text-primary)', marginTop: 'var(--space-3)',
              borderLeft: '3px solid var(--accent-3)', paddingLeft: 'var(--space-3)',
            }}
          >
            {t.nonBranche}
          </p>
        )}

        {res.statut === 'calcule' && (
          <>
            <div className="rhc-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginTop: 'var(--space-3)' }}>
              <div>
                <p style={{ ...eyebrowStyle, color: 'var(--text-muted)' }}>{res.economie >= 0 ? t.economie : t.economieNeg}</p>
                <p style={{ ...chiffre, fontSize: 'clamp(24px, 4vw, 32px)', color: res.economie > 0 ? 'var(--accent-1)' : 'var(--accent-3)', marginTop: 'var(--space-1)' }}>
                  {eur(Math.abs(res.economie))}
                </p>
              </div>
              <div>
                <p style={{ ...eyebrowStyle, color: 'var(--text-muted)' }}>{t.amortiEn}</p>
                <p style={{ ...chiffre, fontSize: 'clamp(24px, 4vw, 32px)', marginTop: 'var(--space-1)' }}>
                  {res.annees === null ? '∞' : `${nombre(res.annees, 1, locale)} ${t.ans}`}
                </p>
                {res.km !== null && (
                  <p style={{ ...texte, fontSize: '13px' }}>
                    {t.soit} {nombre(res.km, 0, locale)} {t.kmUnit}
                  </p>
                )}
              </div>
            </div>

            <p style={{ ...texte, fontWeight: 700, marginTop: 'var(--space-4)', color: res.amorti ? 'var(--accent-1)' : 'var(--accent-3)' }}>
              {res.annees === null ? t.jamais : res.amorti ? t.amorti : t.pasAmorti}
            </p>

            <div style={bloc}>
              <p style={{ ...eyebrowStyle, color: 'var(--text-muted)' }}>{t.conso}</p>
              <p style={{ ...texte, marginTop: 'var(--space-2)' }}>
                {t.essence} : {nombre(res.consoEssenceReelle, 2, locale)} l/100 km · {t.hybride} : {nombre(res.consoHybrideReelle, 2, locale)} l/100 km
                {phev && ` (${locale === 'en' ? 'engine running' : 'moteur thermique en marche'}), ${nombre(res.litresMoyens, 2, locale)} ${t.litresMoyens}`}
              </p>
            </div>

            <div style={bloc}>
              <p style={{ ...eyebrowStyle, color: 'var(--text-muted)' }}>{t.cumul}</p>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 'var(--space-2)', fontSize: '14px' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '6px 0', color: 'var(--text-muted)', fontWeight: 600 }} />
                    <th style={{ textAlign: 'right', padding: '6px 0', color: 'var(--text-muted)', fontWeight: 600 }}>{t.essence}</th>
                    <th style={{ textAlign: 'right', padding: '6px 0', color: 'var(--text-muted)', fontWeight: 600 }}>{t.hybride}</th>
                  </tr>
                </thead>
                <tbody>
                  {([
                    [t.a5, res.cumul5],
                    [t.a10, res.cumul10],
                  ] as const).map(([lib, c]) => (
                    <tr key={lib} style={{ borderTop: '1px solid var(--border)' }}>
                      <td style={{ padding: '6px 0', color: 'var(--text-primary)', fontWeight: 700 }}>{lib}</td>
                      <td style={{ padding: '6px 0', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: c.essence <= c.hybride ? 800 : 400 }}>{eur(c.essence)}</td>
                      <td style={{ padding: '6px 0', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: c.hybride < c.essence ? 800 : 400 }}>{eur(c.hybride)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ ...texte, fontSize: '12px', color: 'var(--text-muted)', marginTop: 'var(--space-2)' }}>{t.cumulNote}</p>
            </div>
          </>
        )}
      </div>

      <p
        role="note"
        style={{
          fontSize: '12px', lineHeight: 1.6, color: 'var(--text-secondary)', fontWeight: 600,
          borderLeft: '3px solid var(--accent-1)', paddingLeft: 'var(--space-3)', margin: 'var(--space-6) 0 0',
        }}
      >
        {t.garde}
      </p>

      <style>{`
        @media (max-width: 780px) {
          .rhc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
