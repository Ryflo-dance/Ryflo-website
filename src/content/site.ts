/**
 * Site-wide settings. Anything left `null` is hidden in the UI until it is filled in.
 * TODO(Ryana): add approved business contact details.
 */
export const site = {
  name: "Ryflo",
  tagline: "Find Your Flow",
  founder: "Ryana Singh",
  description:
    "Shop holographic hula hoop tapes and taped hoops, learn hooping or semi-classical dance, or book India Book of Records holder Ryana Singh for your event.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ryfloo.com",
  contact: {
    email: "hello.ryflo@gmail.com",
    whatsapp: null as string | null, // international format without +, e.g. "919999999999"
    instagram: {
      ryflo: { handle: "ryflo._", url: "https://www.instagram.com/ryflo._/" },
      ryana: { handle: "ryana.singh", url: "https://www.instagram.com/ryana.singh/" },
    },
    city: null as string | null,
  },
  /** Ryana's Calendly booking page (one-on-one hoop and dance sessions). */
  callUrl: "https://calendly.com/ryanasingh333/30min",
  shipping: {
    // Shown on product pages. Replace with the real policy once confirmed.
    note: "Shipping across India. Delivery timelines and charges are confirmed by email.",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Meet Ryana" },
  { href: "/shop", label: "Shop" },
  { href: "/classes", label: "Classes" },
  { href: "/performances", label: "Performances" },
  { href: "/record-with-ryana", label: "Records" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

/** A link that opens a new email to Ryflo. */
export function mailto(subject: string, body?: string) {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}

export function whatsappLink(message: string) {
  if (!site.contact.whatsapp) return null;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
