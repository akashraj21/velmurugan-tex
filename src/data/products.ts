export type ColorOption = {
  name: string;
  hex: string;
  image?: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string | null;
  description: string;
  price?: string;
  colors?: ColorOption[];
};

export const CATEGORY_ORDER = [
  "Men's Wear",
  "Kids' Wear",
  "Women's Wear",
] as const;

export const products: Product[] = [
  // Men's Wear
  {
    id: "men-full-hand-tshirt",
    name: "Men Full Hand T-Shirt",
    category: "Men's Wear",
    image: "/images/fullhand-navy.png",
    description:
      "Premium full sleeve cotton t-shirt made from soft, breathable, skin-friendly fabric for all-day comfort. Modern fit, durable stitching, excellent color retention.",
    price: "₹200/Piece",
    colors: [
      { name: "Navy", hex: "#1e293b", image: "/images/fullhand-navy.png" },
      { name: "Purple", hex: "#7c3aed", image: "/images/fullhand-purple.png" },
      { name: "Orange", hex: "#ea580c", image: "/images/fullhand-orange.png" },
      { name: "Yellow", hex: "#eab308", image: "/images/fullhand-yellow.png" },
      { name: "Black", hex: "#18181b", image: "/images/fullhand-black.png" },
    ],
  },
  {
    id: "mens-polo-tshirt",
    name: "Mens Polo T-Shirt",
    category: "Men's Wear",
    image: "/images/polo-green.png",
    description:
      "Premium cotton polo t-shirts with soft fabric, comfortable fit, and excellent durability. Ideal for uniforms, casual wear, and bulk orders.",
    price: "₹175/Piece",
    colors: [
      { name: "Blue", hex: "#2563eb", image: "/images/polo-blue.png" },
      { name: "Green", hex: "#166534", image: "/images/polo-green.png" },
      { name: "Black", hex: "#18181b", image: "/images/polo-black.png" },
      { name: "Brown", hex: "#78350f", image: "/images/polo-brown.png" },
    ],
  },
  {
    id: "mens-drop-shoulder-tshirt",
    name: "Men's Drop Shoulder T-Shirt",
    category: "Men's Wear",
    image: "/images/drop-shoulder-maroon.png",
    description:
      "Washed-finish drop shoulder t-shirt with printed graphics, relaxed fit, cotton build for everyday streetwear.",
    price: "₹200/Piece",
    colors: [{ name: "Maroon", hex: "#7f1d1d", image: "/images/drop-shoulder-maroon.png" }],
  },
  {
    id: "men-tshirts",
    name: "Men T-Shirts",
    category: "Men's Wear",
    image: "/images/men-tshirts.png",
    description: "Everyday round-neck t-shirts in bulk-ready sizes and colors.",
  },
  // {
  //   id: "men-collar-tshirt",
  //   name: "Men Collar T-Shirt",
  //   category: "Men's Wear",
  //   image: "/images/stock-tshirt.jpg",
  //   description: "Collared cotton tees with clean stitching and strong color retention.",
  // },
  {
    id: "men-acid-wash-tshirt",
    name: "Men's Acid Wash T-Shirt",
    category: "Men's Wear",
    image: "/images/acid-wash-plain.png",
    description: "Acid-wash finish tees for a worn-in, faded streetwear look.",
  },
  {
    id: "men-tshirt",
    name: "Men T-Shirt",
    category: "Men's Wear",
    image: "/images/men-tshirt.png",
    description: "Standard-fit cotton round-neck t-shirt, manufactured in bulk quantities.",
    colors: [
      { name: "Green", hex: "#14532d", image: "/images/plain-tshirt-green.png" },
      { name: "Yellow", hex: "#eab308", image: "/images/plain-tshirt-yellow.png" },
    ],
  },

  // Kids' Wear
  {
    id: "kids-wear-cotton",
    name: "Kids Wear Cotton",
    category: "Kids' Wear",
    image: "/images/cotton-kids-wear-1.png",
    description: "Breathable cotton kidswear manufactured in Coimbatore, soft against sensitive skin.",
  },
  {
    id: "cotton-kids-wear",
    name: "Cotton Kids Wear",
    category: "Kids' Wear",
    image: "/images/cotton-kids-wear-2.png",
    description: "Pre-shrunk, colorfast cotton sets for children.",
  },
  {
    id: "grey-boy-set",
    name: "Grey Boy Cotton T-Shirt Short Set",
    category: "Kids' Wear",
    image: "/images/kids-tshirt.png",
    description: "\"The Sky Is Your Limit\" printed cotton t-shirt and shorts set for boys, durable seams.",
  },
  {
    id: "boys-camo-set",
    name: "Boys Camo Print Co-ord Set",
    category: "Kids' Wear",
    image: "/images/kids-camo-set.png",
    description: "Printed cotton t-shirt and shorts co-ord set for boys.",
  },
  {
    id: "kids-blue-set",
    name: "Boys Graphic Print Co-ord Set",
    category: "Kids' Wear",
    image: "/images/kids-blue-set.png",
    description: "Printed cotton t-shirt and shorts set for boys, soft jersey fabric.",
  },
  {
    id: "kids-green-smiley-set",
    name: "Boys Smiley Print Co-ord Set",
    category: "Kids' Wear",
    image: "/images/kids-green-smiley-set.png",
    description: "All-over smiley print t-shirt with matching shorts, breathable cotton.",
  },
  {
    id: "kids-striped-pajama-set",
    name: "Kids Striped Pajama Set",
    category: "Kids' Wear",
    image: "/images/kids-striped-pajama-set.png",
    description: "Striped cotton t-shirt and pajama pant set, soft for everyday and sleepwear.",
  },
  {
    id: "girls-striped-set",
    name: "Girls Striped Co-ord Set",
    category: "Kids' Wear",
    image: "/images/girls-striped-set.png",
    description: "Striped cotton t-shirt and capri set for girls, soft and breathable.",
  },
  // {
  //   id: "girls-floral-set",
  //   name: "Girls Floral Co-ord Set",
  //   category: "Kids' Wear",
  //   image: "/images/girls-floral-set.png",
  //   description: "Floral printed cotton t-shirt and pant set for girls, all-day comfort.",
  // },

  // Oversized T-Shirts (Men's Wear)
  {
    id: "oversized-printed-tshirt",
    name: "Oversized Printed T-Shirt",
    category: "Men's Wear",
    image: "/images/oversized-dream-print.png",
    description: "Printed oversized tees, heavyweight cotton, streetwear fit.",
  },
  {
    id: "cotton-oversized-tshirt",
    name: "Cotton Oversized T-Shirt",
    category: "Men's Wear",
    image: "/images/cotton-oversized-tshirt.jpg",
    description: "100% cotton oversized fit, blank or print-ready.",
  },
  {
    id: "tshirt-oversized",
    name: "T-Shirt Oversized",
    category: "Men's Wear",
    image: "/images/oversized-venomous-print.png",
    description: "Washed-finish oversized tee with graphic print, relaxed everyday fit.",
  },
  {
    id: "men-oversized-tshirts",
    name: "Men Oversized T-Shirts",
    category: "Men's Wear",
    image: "/images/tshirts.png",
    description: "Oversized fits tailored for men, bulk production ready.",
    price: "₹175/Piece",
    colors: [{ name: "Navy", hex: "#1e293b" }],
  },
  {
    id: "men-oversized-tshirts-2",
    name: "Men Oversized T-Shirts - Premium",
    category: "Men's Wear",
    image: "/images/men-oversized-tshirts-2.jpg",
    description: "Premium finish oversized t-shirts for retail and export.",
  },

  // Women's Wear
  {
    id: "ladies-lounge-pant",
    name: "Women Cotton Printed Pant",
    category: "Women's Wear",
    image: "/images/ladies-lounge-pant.png",
    description: "Spun cotton printed lounge pants, elastic waist, all-day comfort.",
  },
];

export const categories = CATEGORY_ORDER.filter((c) =>
  products.some((p) => p.category === c)
);
