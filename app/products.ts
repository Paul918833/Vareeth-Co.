export interface ProductVariant {
  size: string;
  price: number; // in ₹
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  variants: ProductVariant[];
}

export const products: Product[] = [
  {
    id: "chilli-powder",
    name: "Chilli Powder",
    description: "Bold, fiery, and full of flavor — stone-ground from sun-dried red chillies at our family mill in Angamaly.",
    image: "/images/placeholder-spice.jpg",
    variants: [
      { size: "100g", price: 79 },
      { size: "250g", price: 179 },
      { size: "500g", price: 339 },
    ],
  },
  {
    id: "kashmiri-chilli-powder",
    name: "Kashmiri Chilli Powder",
    description: "Deep red color with a mild, smoky heat — perfect for adding vibrant color without overwhelming spice.",
    image: "/images/placeholder-spice.jpg",
    variants: [
      { size: "100g", price: 129 },
      { size: "250g", price: 289 },
      { size: "500g", price: 559 },
    ],
  },
  {
    id: "coriander-powder",
    name: "Coriander Powder",
    description: "Warm, citrusy, and earthy — a kitchen staple ground fresh for maximum aroma.",
    image: "/images/placeholder-spice.jpg",
    variants: [
      { size: "100g", price: 69 },
      { size: "250g", price: 149 },
      { size: "500g", price: 269 },
    ],
  },
  {
    id: "turmeric-powder",
    name: "Turmeric Powder",
    description: "Rich golden turmeric with earthy depth, sourced and milled the traditional way.",
    image: "/images/placeholder-spice.jpg",
    variants: [
      { size: "100g", price: 79 },
      { size: "250g", price: 159 },
      { size: "500g", price: 299 },
    ],
  },
  {
    id: "garam-masala",
    name: "Garam Masala",
    description: "A fragrant blend of roasted whole spices, ground fresh in small batches for authentic depth of flavor.",
    image: "/images/placeholder-spice.jpg",
    variants: [
      { size: "100g", price: 139 },
      { size: "250g", price: 309 },
      { size: "500g", price: 609 },
    ],
  },
];
