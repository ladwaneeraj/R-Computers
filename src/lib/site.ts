/**
 * Single source of truth for every business fact on the site.
 *
 * Anything marked PLACEHOLDER is not yet verified against the real
 * Google Maps listing. Fill it in and every section, CTA, and the
 * schema.org markup update together. Leave a field empty ("" / null / [])
 * and the site hides that piece of UI instead of showing wrong data.
 */

export interface Review {
  quote: string;
  author: string;
  rating: number; // 1..5
}

export interface OpeningHours {
  /** Human label, e.g. "Mon – Sat" */
  days: string;
  /** e.g. "10:00 AM" */
  open: string;
  /** e.g. "8:30 PM" */
  close: string;
  /** schema.org day codes, e.g. ["Monday","Tuesday",...] */
  schemaDays: string[];
  /** 24h times for schema.org, e.g. "10:00" / "20:30" */
  schemaOpen: string;
  schemaClose: string;
}

export const site = {
  name: "R Computers",
  displayName: "R COMPUTERS",
  tagline: "Computer Sales • Repair • CCTV • Printers • Networking",
  description:
    "Computer shop in Davangere for desktops, custom-built and gaming PCs, laptops, components, printers, CCTV installation, networking and expert computer repair.",

  city: "Davangere",
  region: "Karnataka",
  country: "IN",

  /** From the Google Maps link provided by the owner. */
  mapsUrl:
    "https://www.google.com/maps/place/R+Computers/@14.4499501,75.9147071,17.32z/data=!4m6!3m5!1s0x3bba256e1529dcbd:0x30f882fa8433d3f2!8m2!3d14.450491!4d75.9161339!16s%2Fg%2F11f08wtpb1",
  geo: { lat: 14.450491, lng: 75.9161339 },

  /** From the Google Maps listing. */
  streetAddress: "3437/3, College Rd, beside Rayalee Sarovar Hotel, MCC B Block, Kuvempu Nagar",
  postalCode: "577004",

  /** From the Google Maps listing (087221 13803). */
  phone: "+91 87221 13803",
  /** CONFIRM — assumes the shop phone number is also on WhatsApp. Digits only for wa.me links. */
  whatsapp: "918722113803",

  /**
   * PLACEHOLDER — the listing shows "Closes 8 pm" but not weekly days/opening
   * time. Fill in e.g.:
   * [{ days: "Mon – Sun", open: "10:00 AM", close: "8:00 PM",
   *    schemaDays: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
   *    schemaOpen: "10:00", schemaClose: "20:00" }]
   */
  hours: [] as OpeningHours[],

  /** From the Google Maps listing. */
  rating: 4.6 as number | null,
  reviewCount: 62 as number | null,
  /** PLACEHOLDER — real reviews from the listing only. */
  reviews: [] as Review[],

  socials: {
    /** PLACEHOLDER — confirm these belong to the shop before enabling. */
    instagram: "",
    facebook: "",
  },

  /** Deployed URL. Repo: github.com/ladwaneeraj/R-Computers */
  siteUrl: "https://ladwaneeraj.github.io/R-Computers",
};

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&hl=en&output=embed`;

export function waLink(message: string): string {
  if (!site.whatsapp) return "";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  if (!site.phone) return "";
  return `tel:${site.phone.replace(/[^+\d]/g, "")}`;
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Technology", href: "#technology" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "CCTV", href: "#cctv" },
  { label: "Repair", href: "#repair" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
