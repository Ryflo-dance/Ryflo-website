import { img, type Img } from "./media";

export type Finish = {
  /** Colours used by the hoop preview to simulate the tape. Representative only. */
  palette: [string, string, string, string];
  /** Tint of the specular streak. */
  shine: string;
};

export type Product = {
  slug: string;
  name: string;
  category: "tapes" | "hoops";
  collections: ("featured" | "new")[];
  /** Price in INR. `null` = price on request / not yet set. */
  price: number | null;
  status: "in-stock" | "low-stock" | "sold-out" | "coming-soon";
  tagline: string;
  description: string;
  images: Img[];
  finish: Finish;
  /** Optional detail rows (width, length, material…). Only shown when filled in. */
  specs?: { label: string; value: string }[];
  options?: { name: string; values: string[] }[];
  /** Photos for each option value; the first one is also the cart picture. */
  optionImages?: Record<string, Img[]>;
};

/** Tape colours a taped hoop can be ordered in: the same names as the tapes below. */
const tapeColours = ["Lilac", "Bubblegum Pink", "Cotton Candy", "Kiwi Gold", "Rainbow", "Orange Pop", "Neon Lemon"];

/**
 * Prices come from Ryana's product sheet (Nov 2026).
 * TODO(Ryana): confirm tape width/length, stock levels and the "Rainbow" photo.
 */
export const products: Product[] = [
  {
    slug: "lilac",
    name: "Lilac",
    category: "tapes",
    collections: ["featured"],
    price: 799,
    status: "in-stock",
    tagline: "Pearl-soft lilac with a cool silver shift.",
    description:
      "A dreamy, opalescent wrap that flickers between lilac, ice-blue and pearl as your hoop turns. Understated in daylight, quietly magical under stage lights.",
    images: [
      img("products/tapes/lilac-rolls", "Lilac holographic tape rolls in the studio"),
      img("products/hoops/taped-hoop-lilac", "Ryana looking through a hoop wrapped in lilac tape"),
      img("products/tapes/lilac-studio", "Lilac holographic tape rolls on a soft studio backdrop"),
    ],
    finish: { palette: ["#e9dcff", "#bfe3ff", "#ffd6f0", "#f5f0ff"], shine: "#ffffff" },
  },
  {
    slug: "bubblegum-pink",
    name: "Bubblegum Pink",
    category: "tapes",
    collections: ["featured"],
    price: 699,
    status: "in-stock",
    tagline: "Hot pink that melts into violet.",
    description:
      "Playful, punchy and unmistakably Ryflo. Bubblegum Pink flashes from candy pink to electric violet with every rotation.",
    images: [
      img("products/tapes/bubblegum-pink-rolls", "Bubblegum Pink holographic tape rolls in the studio"),
      img("products/tapes/bubblegum-pink-hoop", "Close-up of a hula hoop wrapped in Bubblegum Pink tape"),
      img("products/tapes/bubblegum-pink-studio", "Bubblegum Pink tape rolls stacked in the studio"),
    ],
    finish: { palette: ["#ff4fa3", "#b05cff", "#ff9bd0", "#6f7dff"], shine: "#ffe1f2" },
  },
  {
    slug: "cotton-candy",
    name: "Cotton Candy",
    category: "tapes",
    collections: ["new"],
    price: 699,
    status: "in-stock",
    tagline: "Peach, periwinkle and a sugar-spun glow.",
    description:
      "A sunset in a roll — warm peach melting into periwinkle and blush. Made for flowy, dreamy routines.",
    images: [
      img("products/tapes/cotton-candy-rolls", "Cotton Candy holographic tape rolls in the studio"),
      img("products/tapes/cotton-candy-hoop", "Close-up of a hula hoop wrapped in Cotton Candy tape"),
      img("products/tapes/cotton-candy-studio", "Cotton Candy tape rolls shifting from peach to blue"),
    ],
    finish: { palette: ["#8f86f5", "#f7ad78", "#f4b5e0", "#8fd3f2"], shine: "#fff3e6" },
  },
  {
    slug: "kiwi-gold",
    name: "Kiwi Gold",
    category: "tapes",
    collections: ["new"],
    price: 699,
    status: "in-stock",
    tagline: "Golden glow with a fresh green shimmer.",
    description:
      "Warm gold that turns zesty green and coral as it catches the light. Bright, sunny and full of energy.",
    images: [
      img("products/tapes/kiwi-gold-rolls", "Kiwi Gold holographic tape rolls in the studio"),
      img("products/tapes/kiwi-gold-hoop", "Close-up of a hula hoop wrapped in Kiwi Gold tape"),
      img("products/tapes/kiwi-gold-studio", "Kiwi Gold tape rolls glinting green and gold"),
    ],
    finish: { palette: ["#d7e36a", "#f3b257", "#9ed6ae", "#ee8d86"], shine: "#fffbe0" },
  },
  {
    slug: "rainbow",
    name: "Rainbow",
    category: "tapes",
    collections: ["featured"],
    price: 699,
    status: "in-stock",
    tagline: "Every colour, every spin.",
    description:
      "A full-spectrum holographic finish that throws colour in every direction. For hoopers who want to be seen from the back row.",
    images: [
      img("products/tapes/rainbow-rolls", "Rainbow holographic tape rolls in the studio"),
      img("products/tapes/rainbow-hoop", "Close-up of a hula hoop wrapped in Rainbow tape"),
      img("products/tapes/rainbow-studio", "Rainbow holographic tape rolls in the studio"),
    ],
    finish: { palette: ["#6b7bff", "#ff6bb5", "#ffd56b", "#63e0c6"], shine: "#ffffff" },
  },
  {
    slug: "orange-pop",
    name: "Orange Pop",
    category: "tapes",
    collections: ["new"],
    price: 699,
    status: "in-stock",
    tagline: "Coral heat with a golden flash.",
    description:
      "Juicy coral and tangerine that glints gold at the edges. Pure joy on a sunny afternoon or under warm stage lights.",
    images: [
      img("products/tapes/orange-pop-rolls", "Orange Pop holographic tape rolls in the studio"),
      img("products/tapes/orange-pop-hoop", "Close-up of a hula hoop wrapped in Orange Pop tape"),
      img("products/tapes/orange-pop-studio", "Orange Pop tape rolls in warm studio light"),
    ],
    finish: { palette: ["#ff5a50", "#ffb347", "#ff7fa9", "#ffd27a"], shine: "#fff0d6" },
  },
  {
    slug: "neon-lemon",
    name: "Neon Lemon",
    category: "tapes",
    collections: ["featured", "new"],
    price: 699,
    status: "in-stock",
    tagline: "Electric lime that pops under UV.",
    description:
      "Our boldest finish. Neon Lemon glows acid-green with flashes of orange — and really comes alive under blacklight.",
    images: [
      img("products/tapes/neon-lemon-rolls", "Neon Lemon holographic tape rolls in the studio"),
      img("products/tapes/neon-lemon-hoop", "Close-up of a hula hoop wrapped in Neon Lemon tape"),
      img("products/tapes/neon-lemon-studio", "A roll of Neon Lemon tape glowing against blue"),
    ],
    finish: { palette: ["#c4ff3a", "#5dff8a", "#f2ff73", "#ff9d57"], shine: "#f7ffd6" },
  },
  {
    slug: "taped-hula-hoop",
    name: "Taped Hula Hoop",
    category: "hoops",
    collections: ["featured", "new"],
    price: 1999,
    status: "in-stock",
    tagline: "Your favourite Ryflo tape, already on the hoop.",
    description:
      "A hula hoop that arrives wrapped in Ryflo holographic tape, so you can skip the taping and go straight to the spinning. Choose any of our seven tape colours.",
    images: [
      img("products/hoops/taped-hoops-all", "Taped hula hoops in every Ryflo colour laid out on the grass"),
      img("products/hoops/taped-hoops-close", "Close-up of hula hoops wrapped in holographic tape"),
    ],
    finish: { palette: ["#ff6bb5", "#9a8cff", "#6be0c8", "#ffd56b"], shine: "#ffffff" },
    options: [{ name: "Tape colour", values: tapeColours }],
    optionImages: {
      Lilac: [
        img("products/hoops/taped-hoops-violet", "Hula hoops wrapped in Lilac tape"),
        img("products/hoops/taped-hoop-lilac", "Ryana holding a hoop wrapped in Lilac tape"),
      ],
      "Bubblegum Pink": [
        img("products/tapes/bubblegum-pink-hoop", "Hula hoops wrapped in Bubblegum Pink tape"),
        img("ryana/portraits/ryana-pink-hoop", "Ryana holding a hoop wrapped in Bubblegum Pink tape"),
      ],
      "Cotton Candy": [
        img("products/tapes/cotton-candy-hoop", "Close-up of a hula hoop wrapped in Cotton Candy tape"),
        img("products/hoops/taped-hoop-cotton-candy", "Ryana holding a hoop wrapped in Cotton Candy tape"),
      ],
      "Kiwi Gold": [
        img("products/tapes/kiwi-gold-hoop", "Hula hoop wrapped in Kiwi Gold tape"),
        img("products/hoops/taped-hoop-green", "Ryana spinning a hoop wrapped in Kiwi Gold tape"),
      ],
      Rainbow: [img("products/tapes/rainbow-hoop", "Hula hoop wrapped in Rainbow tape")],
      "Orange Pop": [
        img("products/tapes/orange-pop-hoop", "Hula hoops wrapped in Orange Pop tape"),
        img("products/hoops/taped-hoop-orange", "Ryana framed by a hoop wrapped in Orange Pop tape"),
      ],
      "Neon Lemon": [
        img("products/tapes/neon-lemon-hoop", "Hula hoops wrapped in Neon Lemon tape"),
        img("ryana/portraits/ryana-neon-hoops", "Ryana smiling through two hoops wrapped in Neon Lemon tape"),
      ],
    },
  },
];

export const categories = [
  { id: "all", label: "Everything" },
  { id: "tapes", label: "Hoop Tapes" },
  { id: "hoops", label: "Hula Hoops" },
  { id: "featured", label: "Featured" },
  { id: "new", label: "New Arrivals" },
] as const;
export type CategoryId = (typeof categories)[number]["id"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function filterProducts(id: CategoryId) {
  if (id === "all") return products;
  if (id === "tapes" || id === "hoops") return products.filter((p) => p.category === id);
  return products.filter((p) => p.collections.includes(id));
}

/** All photos to show for a product, with the chosen option's own photos first. */
export const imagesFor = (p: Product, option?: string): Img[] => [...((option && p.optionImages?.[option]) || []), ...p.images];

/** The finish of the tape with this name, if there is one. */
export const tapeFinish = (name?: string) => products.find((p) => p.category === "tapes" && p.name === name)?.finish;

export const purchasable = (p: Product) => p.price !== null && (p.status === "in-stock" || p.status === "low-stock");

export const statusLabel: Record<Product["status"], string> = {
  "in-stock": "In stock",
  "low-stock": "Only a few left",
  "sold-out": "Sold out",
  "coming-soon": "Coming soon",
};
