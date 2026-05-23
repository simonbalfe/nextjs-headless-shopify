/**
 * Programmatic SEO content. Synthetic data — every "best of" page is generated
 * from the cross product of categories x budgets. Real headless setups would
 * replace this with a CMS fetch (Contentful, Sanity) keyed by the same slug
 * combination, or an LLM-generated batch saved to JSON.
 */
import type { Category } from '@/content/products'

export type BudgetSlug = 'under-50' | 'under-100' | 'under-200'

export type SyntheticPick = {
  name: string
  blurb: string
  price: number
}

export type PseoEntry = {
  category: Category
  categoryLabel: string
  budget: BudgetSlug
  budgetLabel: string
  budgetCeiling: number
  intro: string[]
  picks: SyntheticPick[]
  faqs: { q: string; a: string }[]
}

const BUDGETS: { slug: BudgetSlug; label: string; ceiling: number }[] = [
  { slug: 'under-50', label: 'under $50', ceiling: 50 },
  { slug: 'under-100', label: 'under $100', ceiling: 100 },
  { slug: 'under-200', label: 'under $200', ceiling: 200 },
]

const CATEGORY_CONTEXT: Record<
  Category,
  { label: string; theme: string; archetypes: string[]; faqTopic: string }
> = {
  kitchen: {
    label: 'kitchen',
    theme: 'tools that earn their counter space',
    archetypes: [
      'a workhorse pan',
      'a sharp paring knife',
      'a stoneware mug',
      'a salt cellar',
      'a cast iron grill press',
      'a wooden spoon set',
      'a glass measuring jug',
      'a ceramic pour over',
    ],
    faqTopic: 'kitchen gear',
  },
  living: {
    label: 'living room',
    theme: 'small upgrades that change how a room feels',
    archetypes: [
      'a wool throw',
      'a brass candle holder',
      'a stoneware vase',
      'a linen pillow cover',
      'a ceramic incense holder',
      'a hand-thrown bowl',
      'a small framed print',
      'a hardwood coaster set',
    ],
    faqTopic: 'living room accessories',
  },
  bath: {
    label: 'bath',
    theme: 'morning-routine essentials that hold up',
    archetypes: [
      'a Turkish bath towel',
      'a ceramic soap dish',
      'a teak bath mat',
      'a linen hand towel',
      'a marble tray',
      'a hinoki bath stool',
      'a flax washcloth set',
      'a brass hook',
    ],
    faqTopic: 'bath essentials',
  },
}

function pickPrice(ceiling: number, i: number): number {
  // Spread picks across the budget band, leaving a 15% buffer below the ceiling.
  const max = Math.floor(ceiling * 0.85)
  const min = Math.max(15, Math.floor(ceiling * 0.25))
  const steps = 4
  return Math.round(min + ((max - min) * i) / (steps - 1))
}

export function getPseoEntry(category: Category, budget: BudgetSlug): PseoEntry | null {
  const budgetDef = BUDGETS.find((b) => b.slug === budget)
  const context = CATEGORY_CONTEXT[category]
  if (!budgetDef || !context) return null

  const archetypes = context.archetypes.slice(0, 4)
  const picks: SyntheticPick[] = archetypes.map((name, i) => ({
    name,
    price: pickPrice(budgetDef.ceiling, i),
    blurb: `Earns its place on the shortlist. ${name} that holds up under daily use, at a price that stays ${budgetDef.label}.`,
  }))

  return {
    category,
    categoryLabel: context.label,
    budget,
    budgetLabel: budgetDef.label,
    budgetCeiling: budgetDef.ceiling,
    intro: [
      `We picked four ${context.label} essentials ${budgetDef.label}. Each one earns a spot through ${context.theme}, not through marketing.`,
      'The list runs from the entry of the band up to just under the ceiling. If a product is on this page, it has been used in our own homes for at least three months.',
    ],
    picks,
    faqs: [
      {
        q: `What should I buy first for ${context.label} ${budgetDef.label}?`,
        a: `Start with ${archetypes[0]}. It compounds the value of everything else you own in this category.`,
      },
      {
        q: `Is ${budgetDef.label} enough for quality ${context.faqTopic}?`,
        a: `For most homes, yes. The biggest gains in ${context.faqTopic} come from the first $50, not the next $500. Past that, you are paying for marginal upgrades.`,
      },
      {
        q: `How often should ${context.label} items be replaced?`,
        a: 'If chosen well, rarely. Cast iron, brass, hardwood, and linen all improve with use. Replace only when a piece breaks or no longer fits the room.',
      },
    ],
  }
}

export function listPseoEntries(): { category: Category; budget: BudgetSlug }[] {
  const out: { category: Category; budget: BudgetSlug }[] = []
  const cats = Object.keys(CATEGORY_CONTEXT) as Category[]
  for (const c of cats) for (const b of BUDGETS) out.push({ category: c, budget: b.slug })
  return out
}
