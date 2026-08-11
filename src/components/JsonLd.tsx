import { site } from "@/lib/site";

/**
 * schema.org ComputerStore markup, driven entirely by lib/site.ts.
 * Unverified fields (phone, street address, hours, ratings) are omitted
 * until they are filled in — nothing is invented for search engines.
 */
export function JsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    name: site.name,
    description: site.description,
    url: site.siteUrl,
    hasMap: site.mapsUrl,
    address: {
      "@type": "PostalAddress",
      ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
      addressLocality: site.city,
      addressRegion: site.region,
      ...(site.postalCode ? { postalCode: site.postalCode } : {}),
      addressCountry: site.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.hours.length
      ? {
          openingHoursSpecification: site.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.schemaDays,
            opens: h.schemaOpen,
            closes: h.schemaClose,
          })),
        }
      : {}),
    ...(site.rating && site.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: site.rating,
            reviewCount: site.reviewCount,
          },
        }
      : {}),
    ...(site.socials.instagram || site.socials.facebook
      ? {
          sameAs: [site.socials.instagram, site.socials.facebook].filter(Boolean),
        }
      : {}),
    makesOffer: [
      "Desktop computers",
      "Custom-built PCs",
      "Gaming PCs",
      "Laptops",
      "Computer components",
      "Printers and printer service",
      "CCTV cameras and installation",
      "Networking equipment",
      "Computer and laptop repair",
      "Data recovery",
      "AMC and business IT solutions",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
