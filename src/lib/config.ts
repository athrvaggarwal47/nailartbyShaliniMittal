export const siteConfig = {
  name: "Lustre Press",
  tagline: "Luxury press-on artistry for modern, soft-glam moments.",
  description:
    "A premium press-on nails storefront with a polished shopping experience and an easy admin dashboard for managing products and orders.",
  storyHeading: "Handcrafted sets, designed to feel like your signature finish.",
  story:
    "Lustre Press is built around salon-level detail, wearable comfort, and custom beauty moments that still feel effortless. Every set is curated with softness, shine, and a little glow.",
  email: "hello@lustrepress.com",
  instagram: "@lustrepressstudio",
  phone: "+91 90000 00000",
  shippingNote: "Ships in 2-4 business days.",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export const sizeOptions = ["S", "M", "L", "Custom"] as const;

export const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Featured First", value: "featured" },
] as const;

export const categoryOptions = [
  "Soft glam",
  "Chrome glow",
  "Minimal nude",
  "Bridal luxe",
] as const;

export const themeStorageKey = "lustre-theme";
export const introStorageKey = "lustre-intro-played";
export const cartStorageKey = "lustre-cart";
