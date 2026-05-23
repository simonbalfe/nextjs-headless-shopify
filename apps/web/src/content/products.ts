export type Category = 'kitchen' | 'living' | 'bath'

export const categories: { slug: Category; label: string; description: string }[] = [
  {
    slug: 'kitchen',
    label: 'Kitchen',
    description:
      'Tools you use every day. Cast iron, ceramic, and walnut chosen to outlast the trends.',
  },
  {
    slug: 'living',
    label: 'Living',
    description: 'Soft goods and small objects for rooms you spend time in.',
  },
  {
    slug: 'bath',
    label: 'Bath',
    description: 'Towels, linen, and ceramics for a quieter morning routine.',
  },
]

export type Product = {
  slug: string
  name: string
  category: Category
  price: number
  blurb: string
  description: string
  material: string
  inStock: boolean
}

export const products: Product[] = [
  {
    slug: 'cast-iron-skillet-10',
    name: 'Cast Iron Skillet, 10"',
    category: 'kitchen',
    price: 65,
    blurb: 'Pre-seasoned, made to season further over the next thirty years.',
    description:
      'A 10-inch pre-seasoned cast iron skillet with a flat pour spout on each side. Heavy enough to hold heat for a sear, light enough to lift one-handed.',
    material: 'Cast iron',
    inStock: true,
  },
  {
    slug: 'ceramic-pour-over',
    name: 'Ceramic Pour Over',
    category: 'kitchen',
    price: 38,
    blurb: 'Single-cup ceramic dripper with a flat base for any mug.',
    description:
      'A glazed stoneware pour-over cone. Internal ribs lift the paper filter for an even extraction. Pairs with size 02 filters.',
    material: 'Stoneware',
    inStock: true,
  },
  {
    slug: 'walnut-cutting-board',
    name: 'Walnut Cutting Board',
    category: 'kitchen',
    price: 95,
    blurb: 'Edge-grain walnut, oiled and ready to use.',
    description:
      'An edge-grain walnut board, 16 by 11 inches. Finished with food-safe mineral oil. Hand-wash, re-oil twice a year.',
    material: 'Walnut',
    inStock: true,
  },
  {
    slug: 'espresso-cup-pair',
    name: 'Espresso Cups, Set of 2',
    category: 'kitchen',
    price: 28,
    blurb: 'Hand-thrown stoneware. Three ounces, the right weight.',
    description:
      'Hand-thrown stoneware espresso cups, three ounces each. Slight variation between cups is expected and intentional.',
    material: 'Stoneware',
    inStock: true,
  },
  {
    slug: 'wool-throw',
    name: 'Wool Throw Blanket',
    category: 'living',
    price: 145,
    blurb: 'Heavyweight lambswool, 50 by 70 inches.',
    description:
      'A heavyweight lambswool throw woven in Portugal. 50 by 70 inches, fringe-trimmed. Warmer than it looks.',
    material: 'Lambswool',
    inStock: true,
  },
  {
    slug: 'linen-pillowcase-pair',
    name: 'Linen Pillowcases, Pair',
    category: 'living',
    price: 75,
    blurb: 'Stonewashed European linen, standard size.',
    description:
      'Pair of stonewashed European linen pillowcases, standard size. Soft from the first wash, softer after the fifth.',
    material: 'Linen',
    inStock: true,
  },
  {
    slug: 'brass-candle-holder',
    name: 'Brass Candle Holder',
    category: 'living',
    price: 42,
    blurb: 'Solid brass, weighted base, taper candles.',
    description:
      'A solid brass candle holder, machined and lightly polished. Weighted base. Holds a standard half-inch taper.',
    material: 'Brass',
    inStock: true,
  },
  {
    slug: 'stoneware-vase',
    name: 'Stoneware Vase',
    category: 'living',
    price: 58,
    blurb: 'A small bud vase that does not try too hard.',
    description:
      'A 6-inch stoneware bud vase with a matte off-white glaze. Wide enough for a small handful of stems.',
    material: 'Stoneware',
    inStock: false,
  },
  {
    slug: 'turkish-bath-towel',
    name: 'Turkish Bath Towel',
    category: 'bath',
    price: 48,
    blurb: 'Lightweight cotton, dries fast, packs flat.',
    description:
      'A flat-weave Turkish cotton bath towel. Dries faster than a terry towel, packs into a backpack, gets softer with each wash.',
    material: 'Cotton',
    inStock: true,
  },
  {
    slug: 'ceramic-soap-dish',
    name: 'Ceramic Soap Dish',
    category: 'bath',
    price: 22,
    blurb: 'Drains. Stays put. That is the entire pitch.',
    description:
      'A ceramic soap dish with drainage grooves and a non-slip foot. The bar lasts longer when it can dry.',
    material: 'Ceramic',
    inStock: true,
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: Category) {
  return products.filter((p) => p.category === category)
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}
