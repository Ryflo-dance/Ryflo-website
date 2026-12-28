import type { Metadata } from "next";
import cards from "@/content/og-cards.json";
import { site } from "@/content/site";

/** Raise this after redrawing the pictures, so WhatsApp and others fetch the new ones. */
const CARD_VERSION = 2;

export type CardName = keyof typeof cards;

const isCard = (name: string): name is CardName => name in cards;

/** The branded 1200×630 preview picture for a page, or undefined if none has been made. */
export function ogCard(name: string) {
  if (!isCard(name)) return undefined;
  return { url: `/assets/og/${name}.jpg?v=${CARD_VERSION}`, width: 1200, height: 630, type: "image/jpeg", alt: cards[name].alt };
}

/** Search and link-preview tags for one page: every page gets its own canonical link, title, text and picture. */
export function pageMeta({
  title,
  description,
  path,
  card,
  fallbackImage,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  card: string;
  fallbackImage?: string;
  /** Use the title as it is, without " · Ryflo" at the end. */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const image = ogCard(card) ?? (fallbackImage ? { url: fallbackImage } : ogCard("home")!);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title: fullTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

/** Site-wide facts for search engines: the brand, the website and Ryana. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/apple-icon.png`,
      email: site.contact.email,
      description: site.description,
      founder: { "@id": `${site.url}/#ryana` },
      sameAs: [site.contact.instagram.ryflo.url],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#ryana`,
      name: site.founder,
      url: `${site.url}/about`,
      image: `${site.url}/assets/ryana/portraits/ryana-medal-portrait.webp`,
      jobTitle: "Hula hoop performer, dancer and teacher",
      award: "India Book of Records 2026: 191 hula hoop knee spins on one leg in one minute",
      knowsAbout: ["Hula hooping", "Semi-classical dance", "Bharatanatyam"],
      sameAs: [site.contact.instagram.ryana.url],
      worksFor: { "@id": `${site.url}/#organization` },
    },
  ],
};

/** Safe text for a JSON-LD script tag. */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
