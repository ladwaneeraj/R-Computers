"use client";

import { useRef } from "react";
import { Star, ExternalLink } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-1" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < n ? "fill-volt text-volt" : "text-white/20"}`} />
      ))}
    </span>
  );
}

export function Reviews() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(gsap.utils.selector(root)("[data-review]"), {
        opacity: 0,
        y: 36,
        stagger: 0.14,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="border-y border-white/[0.06] bg-[#04050a] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="GOOGLE REVIEWS" title="WORD GETS AROUND." />
          {site.rating && site.reviewCount ? (
            <div className="flex items-center gap-4">
              <p className="display text-6xl font-bold text-ink">{site.rating.toFixed(1)}</p>
              <div>
                <Stars n={Math.round(site.rating)} />
                <p className="mt-1.5 text-xs text-dim">{site.reviewCount} Google reviews</p>
              </div>
            </div>
          ) : null}
        </div>

        {site.reviews.length ? (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {site.reviews.map((r) => (
              <blockquote key={r.quote} data-review className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-panel p-8">
                <div>
                  <Stars n={r.rating} />
                  <p className="mt-5 text-[15px] leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</p>
                </div>
                <footer className="hud mt-7">— {r.author}</footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <p data-review className="mt-12 max-w-xl leading-relaxed text-dim">
            Read what customers in Davangere say about R Computers directly on our Google
            listing — real reviews from real visits.
          </p>
        )}

        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-12 inline-flex items-center gap-2 text-sm font-medium text-volt"
        >
          See More Reviews on Google
          <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
