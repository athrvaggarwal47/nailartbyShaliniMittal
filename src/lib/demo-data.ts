import { slugify } from "@/lib/utils";
import type { ProductInput } from "@/lib/types";

export const demoProducts: ProductInput[] = [
  {
    name: "Rose Quartz Veil",
    category: "Soft glam",
    finish: "Glossy almond",
    price: 1899,
    shortDescription: "A blush chrome fade with hand-painted pearl detailing.",
    description:
      "Rose Quartz Veil blends translucent blush tones, pearly shimmer, and delicate linework for a soft-glam finish that still feels editorial.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/rose-quartz-veil.svg", "/demo/hero-showcase.svg"],
    details: [
      "Reusable premium gel tips",
      "Soft chrome finish with pearl accents",
      "Perfect for events, bridal moments, and elevated everyday wear",
    ],
    featured: true,
    newArrival: true,
    accent: "from-rose-200 via-fuchsia-100 to-amber-100",
  },
  {
    name: "Lavender Halo",
    category: "Chrome glow",
    finish: "Short square",
    price: 1699,
    shortDescription: "Lilac shimmer with a silver-gloss mirror glow.",
    description:
      "Lavender Halo is a polished short set with silvered shine, dreamy lilac undertones, and a wearable luxury profile.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/lavender-halo.svg", "/demo/hero-showcase.svg"],
    details: [
      "High-shine mirror chrome effect",
      "Durable salon-style finish",
      "Comfortable shape for daily wear",
    ],
    featured: true,
    newArrival: false,
    accent: "from-violet-200 via-fuchsia-100 to-white",
  },
  {
    name: "Champagne Whisper",
    category: "Minimal nude",
    finish: "Medium coffin",
    price: 1499,
    shortDescription: "Nude ombre with micro-foil sparkle and clean lines.",
    description:
      "Champagne Whisper is the understated luxe set: neutral, polished, and softly reflective with just enough metallic sparkle.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/champagne-whisper.svg", "/demo/hero-showcase.svg"],
    details: [
      "Classic neutral palette",
      "Gloss finish with soft foil highlights",
      "Pairs easily with bridal and occasion styling",
    ],
    featured: false,
    newArrival: true,
    accent: "from-amber-100 via-rose-100 to-stone-50",
  },
  {
    name: "Velvet Petal",
    category: "Soft glam",
    finish: "Long almond",
    price: 1999,
    shortDescription: "Petal pink layers with a velvet magnetic sheen.",
    description:
      "Velvet Petal uses dimensional pink layers and a velvety shine to create a rich set that still feels airy and feminine.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/velvet-petal.svg", "/demo/about-studio.svg"],
    details: [
      "Magnetic velvet effect",
      "Extra length with balanced softness",
      "Statement finish without feeling loud",
    ],
    featured: true,
    newArrival: false,
    accent: "from-pink-200 via-purple-100 to-rose-50",
  },
  {
    name: "Pearl Bloom",
    category: "Bridal luxe",
    finish: "Short oval",
    price: 1799,
    shortDescription: "Milky white pearls with subtle floral shimmer.",
    description:
      "Pearl Bloom is a romantic bridal-inspired set with milky finishes, pearl detailing, and a softly luminous look.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/pearl-bloom.svg", "/demo/about-studio.svg"],
    details: [
      "Soft bridal palette",
      "Pearl-inspired finish",
      "Beautiful for ceremonies, shoots, and celebrations",
    ],
    featured: false,
    newArrival: true,
    accent: "from-slate-100 via-rose-50 to-violet-100",
  },
  {
    name: "Golden Blush Aura",
    category: "Chrome glow",
    finish: "Medium almond",
    price: 2099,
    shortDescription: "Warm pink gradients finished with liquid gold highlights.",
    description:
      "Golden Blush Aura pairs creamy blush gradients with fine metallic detail for a rich, premium beauty-brand finish.",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: ["/demo/golden-blush-aura.svg", "/demo/about-studio.svg"],
    details: [
      "Metallic gold line accents",
      "Soft pink ombre base",
      "Ideal for glam events and content days",
    ],
    featured: true,
    newArrival: true,
    accent: "from-amber-200 via-pink-100 to-fuchsia-100",
  },
];

export const seedProducts = demoProducts.map((product) => ({
  ...product,
  slug: slugify(product.name),
}));
