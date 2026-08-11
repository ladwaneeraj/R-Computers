import { MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { site, waLink, telLink } from "@/lib/site";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Repair", href: "#repair" },
  { label: "CCTV", href: "#cctv" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const wa = waLink("Hi R Computers, I have an enquiry.");
  const tel = telLink();

  return (
    <footer className="border-t border-white/[0.06] bg-[#04050a]">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="display text-lg font-bold tracking-[0.18em] text-ink">R COMPUTERS</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-dim">{site.tagline}</p>
            <p className="hud mt-5">
              {site.city}, {site.region}
            </p>
          </div>

          <nav aria-label="Quick links">
            <p className="hud mb-5">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-dim transition-colors hover:text-volt">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="hud mb-5">Reach Us</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-dim transition-colors hover:text-volt">
                  <MapPin className="h-4 w-4" /> Google Maps
                </a>
              </li>
              {wa ? (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-dim transition-colors hover:text-volt">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </li>
              ) : null}
              {tel ? (
                <li>
                  <a href={tel} className="inline-flex items-center gap-2 text-dim transition-colors hover:text-volt">
                    <Phone className="h-4 w-4" /> {site.phone}
                  </a>
                </li>
              ) : null}
              {site.socials.instagram ? (
                <li>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-dim transition-colors hover:text-volt">
                    <ArrowUpRight className="h-4 w-4" /> Instagram
                  </a>
                </li>
              ) : null}
              {site.socials.facebook ? (
                <li>
                  <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-dim transition-colors hover:text-volt">
                    <ArrowUpRight className="h-4 w-4" /> Facebook
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-faint">
            Copyright © {new Date().getFullYear()} R Computers. All rights reserved.
          </p>
          <p className="hud text-[9px]">BUILD&nbsp;·&nbsp;REPAIR&nbsp;·&nbsp;PROTECT</p>
        </div>
      </div>
    </footer>
  );
}
