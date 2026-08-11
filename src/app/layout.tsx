import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: "R Computers — Computer Shop, Sales & Repair in Davangere",
    template: "%s | R Computers Davangere",
  },
  description:
    "R Computers is a computer shop in Davangere, Karnataka for desktops, custom and gaming PCs, laptops, computer hardware, printers, CCTV installation, networking and computer repair.",
  keywords: [
    "computer shop in Davangere",
    "computer repair in Davangere",
    "laptop shop in Davangere",
    "computer sales Davangere",
    "laptop repair Davangere",
    "CCTV installation Davangere",
    "CCTV camera shop Davangere",
    "printer repair Davangere",
    "computer accessories Davangere",
    "gaming PC Davangere",
    "computer hardware Davangere",
    "R Computers Davangere",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.siteUrl,
    siteName: "R Computers",
    title: "R Computers — Build. Repair. Protect.",
    description:
      "Everything your technology needs in Davangere — computers, laptops, components, CCTV, printers, networking and expert repair.",
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "R Computers — Build. Repair. Protect." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "R Computers — Computer Shop in Davangere",
    description:
      "Computers, laptops, components, CCTV, printers, networking and expert repair in Davangere, Karnataka.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  other: {
    // Legacy local-SEO geo tags; harmless and occasionally still read by directories.
    "geo.region": "IN-KA",
    "geo.placename": "Davangere",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
