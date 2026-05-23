export type Article = {
  slug: string
  title: string
  description: string
  date: string
  author: string
  readingMinutes: number
  body: string[]
}

export const articles: Article[] = [
  {
    slug: 'how-to-choose-a-cast-iron-skillet',
    title: 'How to choose a cast iron skillet that will last a lifetime',
    description:
      'Weight, size, surface, and seasoning. A short guide to picking a cast iron skillet you will still be using in twenty years.',
    date: '2026-05-12',
    author: 'Northstore Team',
    readingMinutes: 7,
    body: [
      'A good cast iron skillet has three things going for it. It holds heat, it lasts longer than the kitchen it lives in, and it gets better the more you use it.',
      'Start with the size. A 10-inch pan covers 80% of what most people cook at home. Bigger pans look impressive but quickly get heavy. Smaller pans crowd the food and lose the sear.',
      'Weight matters because heat retention matters. Aim for around 4 to 6 pounds for a 10-inch pan. Lighter than that, the pan cools too fast when food hits it. Heavier than that, you will not enjoy lifting it.',
      'Pre-seasoning saves you a few weeks of patience but does not replace daily use. Cook in it. Wipe it dry. Add a thin film of oil. Skip the soap if you can, but use it if you must. The internet lies about this part.',
    ],
  },
  {
    slug: 'wool-vs-cotton-throws',
    title: 'Wool vs cotton throws: which one is right for your room',
    description:
      'A direct comparison of wool and cotton throws on warmth, weight, durability, and care.',
    date: '2026-05-03',
    author: 'Northstore Team',
    readingMinutes: 5,
    body: [
      'A throw blanket is one of the few household objects that you touch every day but rarely think about until it disappoints you.',
      'Wool wins on warmth per ounce. A lambswool throw at 3 pounds is warmer than a cotton throw at 5. Wool also breathes, which means it does not turn into a sweat trap.',
      'Cotton wins on care. It tolerates a tumble dryer. Wool does not. If you have pets or kids and the throw will live on a sofa, cotton is the lower-stress choice.',
      'Drape and feel are personal. Wool has weight that pulls down across your lap. Cotton sits lighter. Try both in person if you can.',
    ],
  },
  {
    slug: 'building-a-coffee-setup-under-100',
    title: 'Building a quiet coffee setup for under $100',
    description:
      'A pour-over, a kettle, a grinder, and one ceramic mug. The four pieces that matter, and a budget that keeps it under $100.',
    date: '2026-04-21',
    author: 'Northstore Team',
    readingMinutes: 6,
    body: [
      'You can spend $3,000 on a coffee setup. You do not need to. The four pieces that matter are a pour-over, a kettle, a grinder, and a mug you actually like drinking from.',
      'A ceramic pour-over runs $35 to $45. A gooseneck kettle (stovetop, no electronics) runs $30 to $50. A hand grinder for whole beans runs $30 to $50. A stoneware mug, $15 to $25.',
      'The grinder is the single piece worth upgrading first. Pre-ground coffee is fine for a week but loses its edge fast. A hand grinder gives you fresh ground in 90 seconds and lasts a decade.',
      'Everything past this list is preference, not improvement. A scale helps. A timer helps. A second mug is nice. None of it changes the cup more than the grinder did.',
    ],
  },
  {
    slug: 'caring-for-stoneware',
    title: 'Caring for stoneware: the short version',
    description:
      'Dishwasher rules, thermal shock, chips, and why your stoneware mug feels different after a year.',
    date: '2026-04-08',
    author: 'Northstore Team',
    readingMinutes: 4,
    body: [
      'Stoneware is forgiving. It is not bone china. You can put it in the dishwasher, microwave it, and stack it without losing sleep.',
      'The two things that hurt it are thermal shock and impact. Do not move a cold piece directly onto a hot stove. Do not drop it onto a tile floor. That is most of the rulebook.',
      'Glaze crazing (fine cracks in the surface) is normal after a year of daily use. It does not affect food safety unless the glaze itself is cracked through. The mug is just settling into its job.',
      'A small chip on the rim is the natural lifespan of a mug. Use the chipped one for cold drinks and rotate a fresh one into the rotation.',
    ],
  },
]
