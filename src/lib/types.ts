export type Category =
  | "rings"
  | "earrings"
  | "pendants"
  | "bracelets"
  | "anklets"
  | "chains"
  | "sets"
  | "mangalsutras"
  | "nose-pins"
  | "toe-rings"
  | "bangles";

export type Metal = "Sterling Silver" | "Rose Gold Plated" | "Gold Plated" | "Oxidised Silver";

export type Gemstone =
  | "Zircon"
  | "Amethyst"
  | "Emerald"
  | "Ruby"
  | "Sapphire"
  | "Pearl"
  | "Moonstone"
  | "Opal"
  | "Garnet"
  | "Blue Topaz"
  | "Citrine"
  | "Evil Eye Enamel"
  | "None";

export type Gender = "women" | "men" | "unisex" | "kids";

export type Motif =
  | "solitaire"
  | "halo"
  | "band"
  | "floral"
  | "heart"
  | "evil-eye"
  | "infinity"
  | "drop"
  | "stud"
  | "hoop"
  | "jhumka"
  | "tennis"
  | "charm"
  | "beads"
  | "plain"
  | "moon"
  | "butterfly";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Category;
  style: string;
  motif: Motif;
  metal: Metal;
  gemstone: Gemstone;
  gemColor: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  badges: string[];
  occasions: string[];
  themes: string[];
  gender: Gender;
  collections: string[];
  sizes: string[];
  weight: string;
  dimensions: string;
  description: string;
  /** Real photo URLs. When empty, the illustrated placeholder art is rendered. */
  images: string[];
  createdAt: string;
  popularity: number;
  stock: number;
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  /** Returns true when a product belongs in this collection. */
  match: (p: Product) => boolean;
  tone?: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  size?: string;
  qty: number;
  giftWrap?: boolean;
}

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}
