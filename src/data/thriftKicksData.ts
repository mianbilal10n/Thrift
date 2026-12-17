// ============================================================================
// THRIFT KICKS — CENTRALIZED CONTENT, PRODUCTS & IMAGE CONSTANTS
// Edit any copy, pricing, categories, or image URLs in this single file.
// ============================================================================

export type FilterCategory =
  | 'All'
  | 'Fresh Fits'
  | 'Heavy Heat'
  | 'Go Flow'
  | 'Slide Zone'
  | 'Core Edit';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: Exclude<FilterCategory, 'All'>;
  colorway: string;
  description: string;
  image: string;
  alt: string;
  defaultLiked?: boolean;
}

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface LifestylePhoto {
  id: string;
  src: string;
  alt: string;
  column: 'left' | 'right';
  aspectClass: string;
  floatDelay: number;
}

export interface DropImage {
  id: string;
  src: string;
  alt: string;
}

// ----------------------------------------------------------------------------
// BRAND, WHATSAPP & CURRENCY HELPERS
// ----------------------------------------------------------------------------
export const BRAND_NAME = 'Thrift Kicks';
export const WHATSAPP_NUMBER = '923167094848';

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

export function getWhatsAppOrderUrl(details: {
  name: string;
  price: number;
  category?: string;
  size?: string | number | null;
}): string {
  const formattedSize =
    details.size === undefined || details.size === null
      ? null
      : typeof details.size === 'number'
      ? `EU ${details.size}`
      : details.size;

  const lines = [
    'Assalam-o-Alaikum! I would like to order from Thrift Kicks:',
    `Product: ${details.name}`,
    details.category ? `Category: ${details.category}` : null,
    formattedSize ? `Size: ${formattedSize}` : null,
    `Price: ${formatPKR(details.price)}`,
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'drops', label: 'Drops', href: '#drops' },
  { id: 'fresh-in', label: 'Fresh In', href: '#fresh-in' },
];

// ----------------------------------------------------------------------------
// SECTION 2: DARK HERO ("REIMAGINED COMFORT")
// ----------------------------------------------------------------------------
export const HERO_FEATURE_IMAGE_URL = '/hero.jpg';

export const DARK_HERO_COPY = {
  headlineLine1: 'REIMAGINED',
  headlineLine2: 'COMFORT',
  subtext:
    'Built for Every Move, Every Outfit. And Every Move Looks Up And Shows Vibe.',
  tags: ['Comfort', 'Style', 'Trendy'] as const,
  defaultActiveTag: 'Style' as const,
  leftOverlayLine1: 'Comfort Evolved',
  leftOverlayLine2: 'Style Perfected.',
  rightOverlayTitle: 'Flash Drop 25%',
  rightOverlaySubtitle: 'Our All New Arrival',
  ratingText: '4.8/5 From 12,000+ Customers',
  scrollLabel: 'Scroll To Explore',
  heroAlt:
    'Young woman in a black cropped long-sleeve and grey baggy sweatpants leaning against a giant brown suede sneaker with three white stripes and a caramel gum sole',
  avatars: [
    {
      src: '/src/assets/images/hero_avatar_1.jpg',
      alt: 'Thrift Kicks customer wearing an orange cap',
    },
    {
      src: '/src/assets/images/hero_avatar_2.jpg',
      alt: 'Smiling Thrift Kicks customer in yellow jacket',
    },
    {
      src: '/src/assets/images/hero_avatar_3.jpg',
      alt: 'Happy Thrift Kicks community member',
    },
  ],
};

// ----------------------------------------------------------------------------
// SECTION 3: LIGHT HERO ("Not Just Shoes A Lifestyle")
// ----------------------------------------------------------------------------
export const LIGHT_HERO_COPY = {
  titleTop: 'Not Just Shoes',
  titleAccent: 'A Lifestyle',
  description:
    'Every Pair Is Designed To Match Your Grind, Your Goals, And Your Style Comfort.',
  ctaLabel: 'Live The Style',
};

export const LIFESTYLE_PHOTOS: LifestylePhoto[] = [
  {
    id: 'city-kicks',
    src: '/src/assets/images/lifestyle_1_city.jpg',
    alt: 'White sneakers and cream pants posed against a downtown city skyline',
    column: 'left',
    aspectClass: 'aspect-[16/10]',
    floatDelay: 0,
  },
  {
    id: 'red-boots',
    src: '/src/assets/images/lifestyle_2_red_boots.jpg',
    alt: 'Red cargo pants with chunky white lug-sole boots stepped upward against blue clouds',
    column: 'left',
    aspectClass: 'aspect-[4/4.3]',
    floatDelay: 0.35,
  },
  {
    id: 'sunglasses-cream',
    src: '/src/assets/images/lifestyle_3_sunglasses.jpg',
    alt: 'Woman wearing dark sunglasses and a cream crewneck sweatshirt in daylight',
    column: 'left',
    aspectClass: 'aspect-[16/10]',
    floatDelay: 0.7,
  },
  {
    id: 'cargo-jump',
    src: '/src/assets/images/lifestyle_4_cargo_jump.jpg',
    alt: 'Low-angle shot of a person in black cargo streetwear jumping against a blue sky',
    column: 'right',
    aspectClass: 'aspect-[3/4.6]',
    floatDelay: 0.2,
  },
  {
    id: 'grey-joggers',
    src: '/src/assets/images/lifestyle_5_grey_joggers.jpg',
    alt: 'Grey joggers and crisp white high-top sneaker captured mid-air against blue sky',
    column: 'right',
    aspectClass: 'aspect-[3/4.9]',
    floatDelay: 0.55,
  },
];

// ----------------------------------------------------------------------------
// SECTION 4 & 5: STYLE UPGRADE + FILTERABLE PRODUCT CATALOG
// ----------------------------------------------------------------------------
export const CATALOG_COPY = {
  heading: 'Your Everyday Style Upgrade',
  description:
    'Level Up Your Daily Look With Shoes That Blend Comfort, Attitude, And Effortless Style. Designed For Every Move From School Runs To Weekend Plans.',
};

export const FILTER_CATEGORIES: FilterCategory[] = [
  'All',
  'Fresh Fits',
  'Heavy Heat',
  'Go Flow',
  'Slide Zone',
  'Core Edit',
];

export const PRODUCT_US_SIZES = [
  'US 6',
  'US 7',
  'US 8',
  'US 9',
  'US 10',
  'US 11',
  'US 12',
  'US 13',
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'cream-low-top',
    name: 'Cream Low Top',
    price: 61600,
    originalPrice: 77000,
    category: 'Core Edit',
    colorway: 'Sail Cream / Warm Stone',
    description:
      'A clean everyday low-top crafted with supple cream leather overlays, perforated toe box breathability, and a tonal cushioned cupsole.',
    image: '/src/assets/images/prod_1_cream_low.jpg',
    alt: 'Cream Low Top beige and white leather low-top sneaker pair',
  },
  {
    id: 'panda-high-top',
    name: 'Panda High Top',
    price: 72800,
    originalPrice: 91000,
    category: 'Heavy Heat',
    colorway: 'Jet Black / Crisp White',
    description:
      'Iconic high-cut basketball silhouette built in contrast full-grain leather with padded collar support and grippy court-ready rubber traction.',
    image: '/src/assets/images/prod_2_panda_high.jpg',
    alt: 'Panda High Top black and white leather high-top basketball sneaker pair',
    defaultLiked: true,
  },
  {
    id: 'reebok-flexileux-25',
    name: 'Reebok Flexileux 25',
    price: 134400,
    originalPrice: 168000,
    category: 'Fresh Fits',
    colorway: 'Chalk White / Sand Clay',
    description:
      'Sculpted lifestyle runner pairing layered suede-and-mesh paneling with a responsive foam midsole engineered for all-day street comfort.',
    image: '/src/assets/images/prod_3_reebok.jpg',
    alt: 'Reebok Flexileux 25 sculpted cream lifestyle runner sneaker',
  },
  {
    id: 'airmax-25',
    name: 'AirMax 25',
    price: 70000,
    originalPrice: 87500,
    category: 'Heavy Heat',
    colorway: 'Metallic Silver / Slate Grey',
    description:
      'Bold chunky streetwear trainer featuring tonal synthetic cages, breathable mesh underlays, and plush heel cushioning built for statement fits.',
    image: '/src/assets/images/prod_4_airmax.jpg',
    alt: 'AirMax 25 metallic grey chunky streetwear sneaker',
  },
  {
    id: 'brightex-300',
    name: 'Brightex 300',
    price: 154000,
    originalPrice: 192500,
    category: 'Go Flow',
    colorway: 'Obsidian Black / Deep Maroon',
    description:
      'Lightweight athletic runner combining open-weave technical knit with energy-returning midsole pods for smooth transitions from warm-up to downtown.',
    image: '/src/assets/images/prod_5_brightex.jpg',
    alt: 'Brightex 300 black and deep maroon athletic runner sneaker',
  },
  {
    id: 'omini-9',
    name: 'Omini 9',
    price: 84000,
    originalPrice: 105000,
    category: 'Go Flow',
    colorway: 'Chrome Silver / Carbon Black',
    description:
      'Technical 2000s-inspired mesh runner finished with metallic structural ribs, reflective hits, and dual-density heel stability.',
    image: '/src/assets/images/prod_6_omini9.jpg',
    alt: 'Omini 9 silver and black technical mesh runner sneaker',
  },
  {
    id: 'air-x',
    name: 'Air X',
    price: 238000,
    originalPrice: 297500,
    category: 'Core Edit',
    colorway: 'Triple White / Gum Light Brown',
    description:
      'Elevated court classic crafted in smooth crisp white leather, detailed with tonal stitching and grounded by a timeless caramel gum outsole.',
    image: '/src/assets/images/prod_7_airx.jpg',
    alt: 'Air X all-white platform sneaker with caramel gum sole',
  },
  {
    id: 'north-face',
    name: 'North Face',
    price: 266000,
    originalPrice: 332500,
    category: 'Slide Zone',
    colorway: 'Oatmeal Cream / Trail Espresso',
    description:
      'All-terrain trail runner equipped with ripstop upper protection, quick-lace lockdown, and deep multi-directional lugs for any urban or outdoor surface.',
    image: '/src/assets/images/prod_8_northface.jpg',
    alt: 'North Face cream trail runner sneaker with rugged outsole',
  },
];

// ----------------------------------------------------------------------------
// SECTION 6: FEATURED PRODUCT ("Nike Air")
// ----------------------------------------------------------------------------
export const FEATURED_PRODUCT = {
  id: 'featured-nike-air',
  title: 'Nike Air',
  description:
    'TOMS Air. Designed For Comfort That Feels As Fresh. As The Morning Air. Lightweight Canvas, Soft Cushioning, And Effortless Style Made For Days That Move At Your Pace.',
  price: 224000,
  formattedPrice: 'PKR 224,000',
  rating: 4.5,
  image: '/src/assets/images/featured_nike_air_1797498938913.jpg',
  alt: 'Orange, crisp white, and powder blue Nike Air high-top sneakers floating at an angle on a soft grey studio background',
};

// ----------------------------------------------------------------------------
// SECTION 7: TESTIMONIALS
// ----------------------------------------------------------------------------
export const TESTIMONIALS_COPY = {
  headingLine1: 'Every Pair Tells A',
  headingLine2: "Story Here's Theirs",
  ratingScore: '4.5/5',
  trustedText: 'Trusted By 100+ Customer',
  stackAvatars: [
    { src: '/src/assets/images/avatar_stack_1.jpg', alt: 'Streetwear customer in denim jacket' },
    { src: '/src/assets/images/avatar_stack_2.jpg', alt: 'Customer wearing bright yellow puffer' },
    { src: '/src/assets/images/avatar_stack_3.jpg', alt: 'Customer in red winter parka' },
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Real People Real Vibes! Every Pair You See Here Has Already Hit The Streets And The Reviews Say It All. Check Out What Our Crew Thinks About Their New Kicks.',
    name: 'Bruce Frappier',
    role: 'Brand Analyst',
    avatar: '/src/assets/images/avatar_bruce1.jpg',
  },
  {
    id: 't2',
    quote:
      "Every Step Tells A Story Here's What Our Customers Have To Say About The Comfort, Fit, And Feel! These Make Our Shoes Everyday Choice Just Honest Feedback From.",
    name: 'Dorene Beiair',
    role: 'CEO Of company',
    avatar: '/src/assets/images/avatar_dorene.jpg',
  },
  {
    id: 't3',
    quote:
      'We Could Talk About Comfort And Style All Day, But Our Community Says It Better. Read The Real Stories From People Who Live In Our Shoes Every Day.',
    name: 'Bruce Frappier',
    role: 'Brand Manager',
    avatar: '/src/assets/images/avatar_bruce2.jpg',
  },
];

// ----------------------------------------------------------------------------
// SECTION 8: "ELEVATE" BANNER
// ----------------------------------------------------------------------------
export const ELEVATE_BANNER = {
  title: 'ELEVATE',
  description:
    "The Latest Omni 9 Collection Is Here Bold Looks, Wild Comfort, And Limited-Time Offers That Hit Different. Step Up Your Style Game Before It's Gone.",
  collectionLabel: 'Omni 9',
  image: '/src/assets/images/elevate_omni_banner_1797498938399.jpg',
  alt: 'Low-angle editorial portrait of a man in a beanie and olive outfit sitting on a concrete ledge with grey trail sneakers in the foreground against a deep blue sky',
};

// ----------------------------------------------------------------------------
// SECTION 9: "Your Next Level Kicks Just Dropped"
// ----------------------------------------------------------------------------
export const NEXT_DROP_COPY = {
  heading: 'Your Next Level Kicks Just Dropped',
  description:
    'Designed for Those Who Move Different Combine Sleek Design, Premium Comfort, And A Fearless Vibe That Defines Your Generation.',
  ctaLabel: 'Shop The Drop',
};

export const DROP_IMAGES: DropImage[] = [
  {
    id: 'drop-1',
    src: '/src/assets/images/drop_1_red_high.jpg',
    alt: 'Red, white, and black leather high-top sneakers photographed against a teal backdrop',
  },
  {
    id: 'drop-2',
    src: '/src/assets/images/drop_2_yellow_laces.jpg',
    alt: 'White leather sneakers with bright yellow laces resting on a steel railing against blue sky',
  },
  {
    id: 'drop-3',
    src: '/src/assets/images/drop_3_cream_orange.jpg',
    alt: 'Cream and yellow high-top sneakers framed against an orange industrial scaffolding structure',
  },
];

// ----------------------------------------------------------------------------
// SECTION 10: BRAND FOOTER
// ----------------------------------------------------------------------------
export const FOOTER_COPY = {
  wordmark: 'Thrift Kicks',
  leftLabel: 'The vibe',
  rightLabel: 'Brand',
  polaroidImage: '/src/assets/images/footer_polaroid.jpg',
  polaroidAlt: 'Man leaning casually against a tall wooden architectural wall under a clear blue sky',
  cardHeading: 'Step Into Your Best Style',
  cardDescription:
    'Premium Shoes Crafted For Comfort, Confidence, And Everyday Performance.',
  copyright: '© 2026 Thrift Kicks. All rights reserved.',
};
