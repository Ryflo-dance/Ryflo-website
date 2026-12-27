import { products } from "./products";
import { classOfferings } from "./services";
import { record } from "./story";

export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  group: "Pages" | "Shop" | "Classes" | "Ryana";
  /** Extra words people might type. Matched by prefix, so "rec" finds "record". */
  keywords: string[];
};

/** Everything the site search can find. Add an entry here to make a page searchable. */
export const searchIndex: SearchEntry[] = [
  {
    title: "Record with Ryana",
    description: "Reach out about a hula hoop record attempt for yourself, your child or your group.",
    href: "/record-with-ryana",
    group: "Pages",
    keywords: ["record", "records", "attempt", "set a record", "world record", "india book of records", "ibr", "kids", "child", "certificate", "medal"],
  },
  {
    title: "Ryana's India Book of Records title",
    description: `${record.highlight.value} ${record.highlight.label} — ${record.publication}.`,
    href: "/about#record",
    group: "Ryana",
    keywords: ["record", "india book of records", "ibr", "191", "knee spins", "achievement", "certificate", "medal", "award"],
  },
  {
    title: "Meet Ryana",
    description: "Ryana's story — Bharatanatyam, hooping, teaching and founding Ryflo.",
    href: "/about",
    group: "Ryana",
    keywords: ["about", "story", "ryana", "singh", "founder", "bharatanatyam", "dancer", "classical", "biography", "milestones"],
  },
  {
    title: "Classes & workshops",
    description: "Beginner and advanced classes in hooping and semi-classical dance, private sessions and group workshops — in person or online.",
    href: "/classes",
    group: "Classes",
    keywords: ["classes", "class", "learn", "lessons", "teach", "training", "coaching", "online", "kids", "beginner", "workshop"],
  },
  ...classOfferings.map<SearchEntry>((c) => ({
    title: c.title,
    description: c.blurb,
    href: "/classes#enquire",
    group: "Classes",
    keywords: ["class", "classes", "learn", c.group === "semi-classical" ? "classical dance bharatanatyam" : "hula hoop", c.for],
  })),
  {
    title: "Book Ryana for an event",
    description: "Live hoop sets for stages, private and corporate events, and cultural celebrations.",
    href: "/performances#book",
    group: "Pages",
    keywords: ["book", "booking", "hire", "event", "performance", "performances", "show", "stage", "party", "corporate", "wedding", "festival"],
  },
  {
    title: "Shop all tapes",
    description: "Holographic hoop tapes and taped hula hoops.",
    href: "/shop",
    group: "Shop",
    keywords: ["shop", "buy", "tape", "tapes", "hoop", "hoops", "holographic", "price", "order"],
  },
  ...products.map<SearchEntry>((p) => ({
    title: p.name,
    description: p.tagline,
    href: `/shop/${p.slug}`,
    group: "Shop",
    keywords: [p.category, "tape", "buy", "colour", "color", ...p.name.toLowerCase().split(" ")],
  })),
  {
    title: "Gallery",
    description: "Performances, classes, record day and yearbook pages.",
    href: "/gallery",
    group: "Pages",
    keywords: ["gallery", "photos", "pictures", "videos", "archive", "performances"],
  },
  {
    title: "Semi-classical dance gallery",
    description: "Photos and videos of Ryana's semi-classical dance.",
    href: "/gallery/semi-classical",
    group: "Pages",
    keywords: ["gallery", "photos", "semi", "classical", "dance", "bharatanatyam"],
  },
  {
    title: "Contact",
    description: "Questions about an order, a collaboration, or anything else.",
    href: "/contact",
    group: "Pages",
    keywords: ["contact", "email", "whatsapp", "message", "help", "question", "collaboration", "order"],
  },
  {
    title: "Book a session with Ryana",
    description: "See when Ryana is free and pick a time.",
    href: "/contact#call",
    group: "Pages",
    keywords: ["session", "private", "call", "calendly", "book", "booking", "schedule", "talk", "meeting", "appointment"],
  },
  {
    title: "Your cart",
    description: "Review your tapes and email your order.",
    href: "/cart",
    group: "Shop",
    keywords: ["cart", "basket", "checkout", "payment", "shipping"],
  },
];

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");

/** Ranks entries by how well every typed word matches. Words that match nothing drop the entry. */
export function searchSite(query: string, limit = 8): SearchEntry[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored = searchIndex.map((e) => {
    const title = norm(e.title);
    const desc = norm(e.description);
    const keys = e.keywords.map(norm);
    let score = 0;
    for (const w of words) {
      let s = 0;
      if (title.split(/\s+/).some((t) => t.startsWith(w))) s = 6;
      else if (keys.some((k) => k.split(/\s+/).some((t) => t.startsWith(w)))) s = 4;
      else if (desc.includes(w)) s = 1;
      if (!s) return { e, score: 0 };
      score += s;
    }
    // a title that starts with the whole query is the best match ("book" → "Book Ryana…")
    if (title.startsWith(words.join(" "))) score += 3;
    return { e, score };
  });
  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.e);
}

export const searchSuggestions = ["Record", "Classes", "Online", "Book Ryana", "Lilac", "Bharatanatyam"];
