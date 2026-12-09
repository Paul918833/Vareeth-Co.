export interface ProductVariant {
  size: string;
  price: number; // in INR
  mrp?: number; // in INR (optional: omit to hide the M.R.P. / discount display)
}

export interface ProductPageData {
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  image: string;
  tagline: string;
  intro: string;
  highlights: string[];
  pairsWith: string;
  variants: ProductVariant[];
}

export const productPageData: ProductPageData[] = [
  {
    id: 'chilli',
    name: 'Chilli Powder',
    seoTitle: 'Premium Quality Chilli Powder | Stone-Ground Kerala Spices — Vareeth & Co.',
    seoDescription:
      'Premium quality chilli powder, stone-ground from sun-dried red chillies at our family mill in Angamaly, Kerala. Bold, fiery flavour with no fillers. Order online.',
    h1: 'Premium Quality Chilli Powder',
    image: '/chili.PNG',
    tagline: 'Bold, fiery, and full of flavour',
    intro:
      "Our chilli powder is stone-ground in small batches from sun-dried red chillies at our family mill in Angamaly, Kerala — the same mill Vareeth & Co. has run since 1989. There's no blending with fillers or anti-caking agents, just chillies ground fresh to order, so the colour, aroma, and heat come through the way they're meant to.",
    highlights: [
      'Stone-ground in small batches, not mass-milled',
      'Sun-dried red chillies sourced for consistent heat and colour',
      'No fillers, anti-caking agents, or artificial colour',
      'Packed fresh to order at our Angamaly mill',
    ],
    pairsWith: 'Kerala fish curry, chicken curry, sambar, and pickles.',
    variants: [
      { size: '100g', price: 104, mrp: 111 },
      { size: '250g', price: 210, mrp: 228 },
      { size: '500g', price: 309, mrp: 338 },
    ],
  },
  {
    id: 'kashmiri-chilli',
    name: 'Kashmiri Chilli Powder',
    seoTitle: 'Premium Quality Kashmiri Chilli Powder | Vareeth & Co. Stone-Ground Spices',
    seoDescription:
      'Premium quality Kashmiri chilli powder with deep red colour and mild, smoky heat. Stone-ground fresh at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Kashmiri Chilli Powder',
    image: '/kashmiri.PNG',
    tagline: 'Deep red colour, mild smoky heat',
    intro:
      'Kashmiri chilli powder is milled for colour first — a deep, vibrant red with a gentle, smoky warmth rather than sharp heat. We stone-grind it fresh at our Angamaly mill in small batches, so it stays true to that classic Kashmiri profile: rich colour without overwhelming spice.',
    highlights: [
      'Deep red colour with mild, smoky heat',
      'Stone-ground fresh at our family mill in Angamaly, Kerala',
      'No fillers, anti-caking agents, or artificial colour',
      'Ideal where colour matters as much as flavour',
    ],
    pairsWith: 'Butter chicken, tandoori marinades, and curries where colour matters as much as heat.',
    variants: [
      { size: '100g', price: 157, mrp: 169 },
      { size: '250g', price: 339, mrp: 371 },
      { size: '500g', price: 673, mrp: 743 },
    ],
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    seoTitle: 'Premium Quality Coriander Powder | Vareeth & Co. Stone-Ground Kerala Spices',
    seoDescription:
      'Premium quality coriander powder, warm and citrusy, ground fresh at our Angamaly, Kerala family mill for maximum aroma. A daily kitchen staple from Vareeth & Co.',
    h1: 'Premium Quality Coriander Powder',
    image: '/coriander.PNG',
    tagline: 'Warm, citrusy, and earthy',
    intro:
      "Coriander is the everyday backbone of a Kerala kitchen, so we mill it in small batches and pack it fresh to order — grinding ahead of time lets the aroma fade, and that's the one thing we won't compromise on. Ours stays warm, citrusy, and earthy the way it should.",
    highlights: [
      'Ground fresh to order to preserve aroma',
      'Stone-ground at our family mill in Angamaly, Kerala',
      'No fillers or anti-caking agents',
      'An everyday staple for curries, sambar, and masalas',
    ],
    pairsWith: 'Sambar, everyday vegetable curries, and masala bases.',
    variants: [
      { size: '100g', price: 150, mrp: 167 },
      { size: '250g', price: 175, mrp: 189 },
      { size: '500g', price: 318, mrp: 348 },
    ],
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    seoTitle: 'Premium Quality Turmeric Powder | Vareeth & Co. Stone-Ground Kerala Spices',
    seoDescription:
      'Premium quality turmeric powder with rich golden colour and earthy depth, milled the traditional way at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Turmeric Powder',
    image: '/turmeric.JPG',
    tagline: 'Rich golden colour, earthy depth',
    intro:
      "Turmeric is milled the traditional way at our Angamaly mill — slow-ground to keep its colour rich and its flavour earthy rather than flat. It's the same turmeric that's gone into Vareeth & Co. kitchens since the mill first opened in 1989.",
    highlights: [
      'Rich golden colour and earthy depth',
      'Milled the traditional way at our family mill',
      'No fillers, anti-caking agents, or artificial colour',
      'Sourced and ground for daily cooking, not just garnish',
    ],
    pairsWith: 'Dals, rasam, vegetable curries, and rice dishes.',
    variants: [
      { size: '100g', price: 81, mrp: 84 },
      { size: '250g', price: 156, mrp: 168 },
      { size: '500g', price: 244, mrp: 266 },
    ],
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    seoTitle: 'Premium Quality Garam Masala | Vareeth & Co. Stone-Ground Kerala Spice Blend',
    seoDescription:
      'Premium quality garam masala, a fragrant blend of roasted whole spices ground fresh in small batches at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Garam Masala',
    image: '/garam-masala.PNG',
    tagline: 'A fragrant blend of roasted whole spices',
    intro:
      'Our garam masala is roasted and ground in small batches at the Angamaly mill, not blended from pre-ground stock. Roasting the whole spices just before milling is what gives it depth — the fragrance is strongest in the first weeks after grinding, which is why we only mill what we can pack fresh.',
    highlights: [
      'Roasted whole spices, ground fresh in small batches',
      'Blended and milled at our family mill in Angamaly, Kerala',
      'No fillers or artificial additives',
      'Packed fresh to order to preserve fragrance',
    ],
    pairsWith: 'Kerala-style chicken curry, biryani, and any dish finished with a final tempering.',
    variants: [
      { size: '100g', price: 144, mrp: 154 },
      { size: '250g', price: 295, mrp: 322 },
      { size: '500g', price: 572, mrp: 630 },
    ],
  },
  {
    id: 'puttu-powder',
    name: 'Steamed Puttu Powder',
    seoTitle: 'Steamed Puttu Powder 500g | Kerala Puttu Podi — Vareeth & Co.',
    seoDescription:
      'Steamed puttu powder (puttu podi) from Vareeth & Co., made at our family mill in Angamaly, Kerala. 500g pouch for soft, fluffy steamed puttu. Order online.',
    h1: 'Steamed Puttu Powder',
    image: '/puttu-powder.jpg',
    tagline: 'Soft, fluffy puttu, the Kerala way',
    intro:
      'Puttu is the classic Kerala breakfast: steamed cylinders of powder layered with fresh grated coconut. Our steamed puttu powder comes from the Vareeth & Co. family mill in Angamaly, Kerala, packed in a 500g pouch so you can steam fresh puttu at home.',
    highlights: [
      'Puttu powder for soft, fluffy steamed puttu',
      'Made at our family mill in Angamaly, Kerala',
      'Premium stand-up pouch to keep it fresh',
      '500g pack',
    ],
    pairsWith: 'Kadala curry, ripe banana, and fresh grated coconut.',
    variants: [{ size: '500g', price: 150 }],
  },
  {
    id: 'spice-box',
    name: 'Spice Box',
    seoTitle: 'Kerala Spice Box Gift Set | 5 Premium Spices — Vareeth & Co.',
    seoDescription:
      'The Vareeth & Co. Spice Box: our five premium Kerala spices in 250g packs, presented in a wooden box. A thoughtful gift for food lovers. Order online.',
    h1: 'Vareeth & Co. Spice Box',
    image: '/spice-box_1.jpg',
    tagline: 'Our five signature spices, gift-ready',
    intro:
      'The Spice Box brings together the five Vareeth & Co. spices in 250g packs: Chilli Powder, Kashmiri Chilli Powder, Coriander Powder, Turmeric Powder and Garam Masala. Every one is milled at our family mill in Angamaly, Kerala, so it makes a gift or a complete kitchen starter set.',
    highlights: [
      'Five spices, 250g each',
      'Chilli, Kashmiri Chilli, Coriander, Turmeric and Garam Masala',
      'Milled at our family mill in Angamaly, Kerala',
      'Presented in a wooden box, ready to gift',
    ],
    pairsWith: 'Everyday Kerala cooking, and as a gift for anyone who loves to cook.',
    variants: [{ size: '5 × 250g', price: 1800 }],
  },
];

export function getProductPageData(id: string): ProductPageData | undefined {
  return productPageData.find((p) => p.id === id);
}

export interface ProductVariant {
  size: string;
  price: number; // in INR
  mrp: number; // in INR
}

export interface ProductPageData {
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  image: string;
  tagline: string;
  intro: string;
  highlights: string[];
  pairsWith: string;
  variants: ProductVariant[];
}

export const productPageData: ProductPageData[] = [
  {
    id: 'chilli',
    name: 'Chilli Powder',
    seoTitle: 'Premium Quality Chilli Powder | Stone-Ground Kerala Spices — Vareeth & Co.',
    seoDescription:
      'Premium quality chilli powder, stone-ground from sun-dried red chillies at our family mill in Angamaly, Kerala. Bold, fiery flavour with no fillers. Order online.',
    h1: 'Premium Quality Chilli Powder',
    image: '/chili.PNG',
    tagline: 'Bold, fiery, and full of flavour',
    intro:
      "Our chilli powder is stone-ground in small batches from sun-dried red chillies at our family mill in Angamaly, Kerala — the same mill Vareeth & Co. has run since 1989. There's no blending with fillers or anti-caking agents, just chillies ground fresh to order, so the colour, aroma, and heat come through the way they're meant to.",
    highlights: [
      'Stone-ground in small batches, not mass-milled',
      'Sun-dried red chillies sourced for consistent heat and colour',
      'No fillers, anti-caking agents, or artificial colour',
      'Packed fresh to order at our Angamaly mill',
    ],
    pairsWith: 'Kerala fish curry, chicken curry, sambar, and pickles.',
    variants: [
      { size: '100g', price: 104, mrp: 111 },
      { size: '250g', price: 210, mrp: 228 },
      { size: '500g', price: 309, mrp: 338 },
    ],
  },
  {
    id: 'kashmiri-chilli',
    name: 'Kashmiri Chilli Powder',
    seoTitle: 'Premium Quality Kashmiri Chilli Powder | Vareeth & Co. Stone-Ground Spices',
    seoDescription:
      'Premium quality Kashmiri chilli powder with deep red colour and mild, smoky heat. Stone-ground fresh at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Kashmiri Chilli Powder',
    image: '/kashmiri.PNG',
    tagline: 'Deep red colour, mild smoky heat',
    intro:
      'Kashmiri chilli powder is milled for colour first — a deep, vibrant red with a gentle, smoky warmth rather than sharp heat. We stone-grind it fresh at our Angamaly mill in small batches, so it stays true to that classic Kashmiri profile: rich colour without overwhelming spice.',
    highlights: [
      'Deep red colour with mild, smoky heat',
      'Stone-ground fresh at our family mill in Angamaly, Kerala',
      'No fillers, anti-caking agents, or artificial colour',
      'Ideal where colour matters as much as flavour',
    ],
    pairsWith: 'Butter chicken, tandoori marinades, and curries where colour matters as much as heat.',
    variants: [
      { size: '100g', price: 157, mrp: 169 },
      { size: '250g', price: 339, mrp: 371 },
      { size: '500g', price: 673, mrp: 743 },
    ],
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    seoTitle: 'Premium Quality Coriander Powder | Vareeth & Co. Stone-Ground Kerala Spices',
    seoDescription:
      'Premium quality coriander powder, warm and citrusy, ground fresh at our Angamaly, Kerala family mill for maximum aroma. A daily kitchen staple from Vareeth & Co.',
    h1: 'Premium Quality Coriander Powder',
    image: '/coriander.PNG',
    tagline: 'Warm, citrusy, and earthy',
    intro:
      "Coriander is the everyday backbone of a Kerala kitchen, so we mill it in small batches and pack it fresh to order — grinding ahead of time lets the aroma fade, and that's the one thing we won't compromise on. Ours stays warm, citrusy, and earthy the way it should.",
    highlights: [
      'Ground fresh to order to preserve aroma',
      'Stone-ground at our family mill in Angamaly, Kerala',
      'No fillers or anti-caking agents',
      'An everyday staple for curries, sambar, and masalas',
    ],
    pairsWith: 'Sambar, everyday vegetable curries, and masala bases.',
    variants: [
      { size: '100g', price: 150, mrp: 167 },
      { size: '250g', price: 175, mrp: 189 },
      { size: '500g', price: 318, mrp: 348 },
    ],
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    seoTitle: 'Premium Quality Turmeric Powder | Vareeth & Co. Stone-Ground Kerala Spices',
    seoDescription:
      'Premium quality turmeric powder with rich golden colour and earthy depth, milled the traditional way at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Turmeric Powder',
    image: '/turmeric.JPG',
    tagline: 'Rich golden colour, earthy depth',
    intro:
      "Turmeric is milled the traditional way at our Angamaly mill — slow-ground to keep its colour rich and its flavour earthy rather than flat. It's the same turmeric that's gone into Vareeth & Co. kitchens since the mill first opened in 1989.",
    highlights: [
      'Rich golden colour and earthy depth',
      'Milled the traditional way at our family mill',
      'No fillers, anti-caking agents, or artificial colour',
      'Sourced and ground for daily cooking, not just garnish',
    ],
    pairsWith: 'Dals, rasam, vegetable curries, and rice dishes.',
    variants: [
      { size: '100g', price: 81, mrp: 84 },
      { size: '250g', price: 156, mrp: 168 },
      { size: '500g', price: 244, mrp: 266 },
    ],
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    seoTitle: 'Premium Quality Garam Masala | Vareeth & Co. Stone-Ground Kerala Spice Blend',
    seoDescription:
      'Premium quality garam masala, a fragrant blend of roasted whole spices ground fresh in small batches at our Angamaly, Kerala family mill. Order online from Vareeth & Co.',
    h1: 'Premium Quality Garam Masala',
    image: '/garam-masala.PNG',
    tagline: 'A fragrant blend of roasted whole spices',
    intro:
      'Our garam masala is roasted and ground in small batches at the Angamaly mill, not blended from pre-ground stock. Roasting the whole spices just before milling is what gives it depth — the fragrance is strongest in the first weeks after grinding, which is why we only mill what we can pack fresh.',
    highlights: [
      'Roasted whole spices, ground fresh in small batches',
      'Blended and milled at our family mill in Angamaly, Kerala',
      'No fillers or artificial additives',
      'Packed fresh to order to preserve fragrance',
    ],
    pairsWith: 'Kerala-style chicken curry, biryani, and any dish finished with a final tempering.',
    variants: [
      { size: '100g', price: 144, mrp: 154 },
      { size: '250g', price: 295, mrp: 322 },
      { size: '500g', price: 572, mrp: 630 },
    ],
  },
];

export function getProductPageData(id: string): ProductPageData | undefined {
  return productPageData.find((p) => p.id === id);
}

