"use client";

import { useRef } from "react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site, directionsUrl, mapsEmbedUrl, telLink } from "@/lib/site";

export function LocationSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(gsap.utils.selector(root)("[data-loc]"), {
        opacity: 0,
        y: 34,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root }
  );

  const tel = telLink();

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <SectionHeading eyebrow="LOCATION" title="VISIT R COMPUTERS." />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div data-loc className="flex flex-col justify-between gap-10">
          <ul className="space-y-7">
            <li className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
              <div>
                <p className="hud mb-1.5">Address</p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {site.streetAddress ? (
                    <>
                      {site.streetAddress}
                      <br />
                    </>
                  ) : null}
                  {site.city}, {site.region}
                  {site.postalCode ? ` — ${site.postalCode}` : ""}
                </p>
                {!site.streetAddress ? (
                  <p className="mt-1 text-xs text-faint">Full address on our Google Maps listing.</p>
                ) : null}
              </div>
            </li>

            {tel ? (
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
                <div>
                  <p className="hud mb-1.5">Phone</p>
                  <a href={tel} className="text-[15px] text-ink transition-colors hover:text-volt">
                    {site.phone}
                  </a>
                </div>
              </li>
            ) : null}

            <li className="flex gap-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-volt" />
              <div>
                <p className="hud mb-1.5">Opening Hours</p>
                {site.hours.length ? (
                  <ul className="space-y-1 text-[15px] text-ink">
                    {site.hours.map((h) => (
                      <li key={h.days} className="flex gap-4">
                        <span className="w-24 text-dim">{h.days}</span>
                        <span>
                          {h.open} – {h.close}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-dim">Current hours are on our Google Maps listing.</p>
                )}
              </div>
            </li>
          </ul>

          <div className="flex flex-wrap gap-4">
            <MagneticButton href={directionsUrl} target="_blank">
              <Navigation className="h-4 w-4" /> Get Directions
            </MagneticButton>
            <MagneticButton href={site.mapsUrl} target="_blank" variant="ghost">
              Open in Google Maps
            </MagneticButton>
          </div>
        </div>

        <div data-loc className="relative overflow-hidden rounded-2xl border border-white/[0.08]">
          <iframe
            src={mapsEmbedUrl}
            title="R Computers on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[380px] w-full border-0 grayscale-[0.4] invert-[0.92] hue-rotate-180 md:h-[460px]"
          />
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" aria-hidden />
        </div>
      </div>
    </section>
  );
}
