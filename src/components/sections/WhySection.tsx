"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Qualitative trust points only — no invented years, counts or metrics.
 * If verified numbers arrive later, swap these entries for stat blocks.
 */
const points = [
  ["01", "Expert Support", "Professional technical assistance from people who work on this hardware every day."],
  ["02", "Quality Hardware", "Reliable technology and components, sold because they last, not because they're in stock."],
  ["03", "Transparent Service", "Clear communication before any repair or replacement. No surprise bills."],
  ["04", "Complete Solutions", "Hardware, software, CCTV, printers and networking under one roof."],
] as const;

export function WhySection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(gsap.utils.selector(root)("[data-why]"), {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="about" className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <SectionHeading eyebrow="WHY R COMPUTERS" title="TECH YOU CAN TRUST." />

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
        {points.map(([no, title, desc]) => (
          <div key={no} data-why className="group relative bg-panel p-8 transition-colors duration-500 hover:bg-panel-2 md:p-10">
            <p className="text-stroke display text-6xl font-bold transition-colors duration-500 group-hover:[-webkit-text-stroke-color:rgba(63,216,255,0.5)]">
              {no}
            </p>
            <h3 className="display mt-6 text-xl font-semibold text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-dim">{desc}</p>
            <span className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-volt transition-transform duration-500 group-hover:scale-x-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
