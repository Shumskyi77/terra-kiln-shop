import {
  morningMugImage,
  tuesdayMugImage,
  secondCupImage,
  lowBowlImage,
  breakfastBowlImage,
  deepBowlImage,
  dinnerPlateImage,
  sidePlateImage,
  tallVaseImage,
  budVaseImage,
  sillPlanterImage,
  herbPotImage,
} from './images.js'

export const SHIPPING_FLAT = 19
export const FREE_SHIPPING_OVER = 300
export const CLAY_BODY = 'Grey stoneware'
export const FIRED = '1,240°C · 30-minute soak'
export const BATCH = 'Batch 214'

export const CATEGORIES = [
  { id: 'all', label: 'All', singular: 'All pieces' },
  { id: 'mug', label: 'Mugs', singular: 'Mug' },
  { id: 'bowl', label: 'Bowls', singular: 'Bowl' },
  { id: 'plate', label: 'Plates', singular: 'Plate' },
  { id: 'vase', label: 'Vases', singular: 'Vase' },
  { id: 'planter', label: 'Planters', singular: 'Planter' },
]

export const GLAZES = [
  { id: 'ash-over-iron', label: 'ash over iron' },
  { id: 'cream-ash', label: 'cream ash' },
  { id: 'iron-ash', label: 'iron ash' },
  { id: 'moss-crawl', label: 'moss crawl' },
  { id: 'sand-iron', label: 'sand iron' },
]

export const PRODUCTS = [
  {
    id: 'morning-mug-no-2',
    image: morningMugImage,
    name: 'Morning Mug No. 2',
    category: 'mug',
    categoryLabel: 'Mug',
    glaze: 'ash-over-iron',
    glazeColor: '#8A94A0',
    glazeName: 'ash over iron',
    batch: BATCH,
    price: 128,
    spec: '350 ml · 9.5 × 8 cm',
    dimensions: '350 ml · 9.5 cm wide × 8 cm high',
    weight: 340,
    stock: 14,
    size: 'lg',
    description:
      'A straight-sided mug with a pulled handle that leaves room for three fingers. The ash glaze pools grey at the lip and breaks to iron where the clay shows through on the shoulder.',
  },
  {
    id: 'tuesday-mug',
    image: tuesdayMugImage,
    name: 'Tuesday Mug',
    category: 'mug',
    categoryLabel: 'Mug',
    glaze: 'moss-crawl',
    glazeColor: '#5C6650',
    glazeName: 'moss crawl',
    batch: BATCH,
    price: 136,
    spec: '400 ml · 10 × 8.5 cm',
    dimensions: '400 ml · 10 cm wide × 8.5 cm high',
    weight: 390,
    stock: 9,
    size: 'md',
    description:
      'Thrown on a Tuesday, which is when the studio makes mugs. A soft belly, a slightly flared lip, and a moss crawl glaze that breaks into fine olive lines across the shoulder.',
  },
  {
    id: 'second-cup',
    image: secondCupImage,
    name: 'Second Cup',
    category: 'mug',
    categoryLabel: 'Mug',
    glaze: 'cream-ash',
    glazeColor: '#EFE6D8',
    glazeName: 'cream ash',
    batch: BATCH,
    price: 118,
    spec: '280 ml · 8.5 × 7.5 cm',
    dimensions: '280 ml · 8.5 cm wide × 7.5 cm high',
    weight: 290,
    stock: 0,
    size: 'sm',
    description:
      'The smallest mug we throw, for a short black coffee or the second cup you did not plan on. Cream ash glaze, ash freckles, and a thin iron line where the foot meets the shelf.',
  },
  {
    id: 'low-bowl',
    image: lowBowlImage,
    name: 'Low Bowl',
    category: 'bowl',
    categoryLabel: 'Bowl',
    glaze: 'sand-iron',
    glazeColor: '#C9A876',
    glazeName: 'sand iron',
    batch: BATCH,
    price: 164,
    spec: '650 ml · 16 × 7 cm',
    dimensions: '650 ml · 16 cm wide × 7 cm high',
    weight: 540,
    stock: 11,
    size: 'lg',
    description:
      'A wide, low bowl for noodles, olives or a single peach. Sand over iron, with a darker band where the rim caught the kiln shelf and the glaze thinned.',
  },
  {
    id: 'breakfast-bowl',
    image: breakfastBowlImage,
    name: 'Breakfast Bowl',
    category: 'bowl',
    categoryLabel: 'Bowl',
    glaze: 'ash-over-iron',
    glazeColor: '#8A94A0',
    glazeName: 'ash over iron',
    batch: BATCH,
    price: 152,
    spec: '500 ml · 14 × 7.5 cm',
    dimensions: '500 ml · 14 cm wide × 7.5 cm high',
    weight: 470,
    stock: 7,
    size: 'md',
    description:
      'Deep enough for porridge and narrow enough to hold in one hand. Ash over iron runs from pale grey at the rim to near black at the foot.',
  },
  {
    id: 'deep-bowl',
    image: deepBowlImage,
    name: 'Deep Bowl',
    category: 'bowl',
    categoryLabel: 'Bowl',
    glaze: 'moss-crawl',
    glazeColor: '#5C6650',
    glazeName: 'moss crawl',
    batch: BATCH,
    price: 188,
    spec: '800 ml · 17.5 × 9 cm',
    dimensions: '800 ml · 17.5 cm wide × 9 cm high',
    weight: 690,
    stock: 5,
    size: 'lg',
    description:
      'Our largest bowl, for bread dough, a shared salad or fruit on the table. Moss crawl breaks lighter over the belly and pools dark at the base.',
  },
  {
    id: 'dinner-plate',
    image: dinnerPlateImage,
    name: 'Dinner Plate',
    category: 'plate',
    categoryLabel: 'Plate',
    glaze: 'cream-ash',
    glazeColor: '#EFE6D8',
    glazeName: 'cream ash',
    batch: BATCH,
    price: 196,
    spec: 'Ø 27 cm · 2.5 cm high',
    dimensions: 'Ø 27 cm · 2.5 cm high',
    weight: 780,
    stock: 8,
    size: 'lg',
    description:
      'A proper dinner plate with a low, generous rim. Cream ash glaze, tiny ash specks and a slightly darker edge where the glaze thins over the lip.',
  },
  {
    id: 'side-plate',
    image: sidePlateImage,
    name: 'Side Plate',
    category: 'plate',
    categoryLabel: 'Plate',
    glaze: 'iron-ash',
    glazeColor: '#3B3733',
    glazeName: 'iron ash',
    batch: BATCH,
    price: 112,
    spec: 'Ø 19 cm · 2 cm high',
    dimensions: 'Ø 19 cm · 2 cm high',
    weight: 430,
    stock: 16,
    size: 'md',
    description:
      'For toast, cake or the spoon you just used. Iron under ash gives it a dark body with a soft grey bloom across the middle of the plate.',
  },
  {
    id: 'tall-vase',
    image: tallVaseImage,
    name: 'Tall Vase',
    category: 'vase',
    categoryLabel: 'Vase',
    glaze: 'moss-crawl',
    glazeColor: '#5C6650',
    glazeName: 'moss crawl',
    batch: BATCH,
    price: 368,
    spec: '32 cm high · Ø 12 cm',
    dimensions: '32 cm high · 12 cm at the widest point',
    weight: 1150,
    stock: 4,
    size: 'lg',
    description:
      'A tall bottle vase for branches or dried grasses. The neck is pulled thin by hand, and the moss crawl glaze gathers in the shoulder curve.',
  },
  {
    id: 'bud-vase',
    image: budVaseImage,
    name: 'Bud Vase',
    category: 'vase',
    categoryLabel: 'Vase',
    glaze: 'ash-over-iron',
    glazeColor: '#8A94A0',
    glazeName: 'ash over iron',
    batch: BATCH,
    price: 148,
    spec: '17 cm high · Ø 7 cm',
    dimensions: '17 cm high · 7 cm at the widest point',
    weight: 410,
    stock: 12,
    size: 'md',
    description:
      'Small enough for one stem, sturdy enough not to tip. Ash over iron breaks cream at the shoulder and settles dark at the foot.',
  },
  {
    id: 'sill-planter',
    image: sillPlanterImage,
    name: 'Sill Planter',
    category: 'planter',
    categoryLabel: 'Planter',
    glaze: 'sand-iron',
    glazeColor: '#C9A876',
    glazeName: 'sand iron',
    batch: BATCH,
    price: 224,
    spec: '18 cm wide · 14 cm high',
    dimensions: '18 cm wide × 14 cm high',
    weight: 1050,
    stock: 6,
    size: 'lg',
    description:
      'A wide planter for a kitchen windowsill, with a drainage hole in the base. Sand over iron, with a rolled rim that catches the light.',
  },
  {
    id: 'herb-pot',
    image: herbPotImage,
    name: 'Herb Pot',
    category: 'planter',
    categoryLabel: 'Planter',
    glaze: 'moss-crawl',
    glazeColor: '#5C6650',
    glazeName: 'moss crawl',
    batch: BATCH,
    price: 96,
    spec: '11 cm wide · 10.5 cm high',
    dimensions: '11 cm wide × 10.5 cm high',
    weight: 520,
    stock: 13,
    size: 'md',
    description:
      'For a bushy basil or a neat little rosemary. Moss crawl glaze, a thick rolled lip and a saucer line scored into the foot.',
  },
]

export function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id) || null
}

export function formatPrice(value) {
  return `${new Intl.NumberFormat('en-US').format(value)} zł`
}

export function formatGrams(value) {
  return `${new Intl.NumberFormat('en-US').format(value)} g`
}

export function shippingFor(subtotal) {
  if (subtotal <= 0) return 0
  return subtotal > FREE_SHIPPING_OVER ? 0 : SHIPPING_FLAT
}
