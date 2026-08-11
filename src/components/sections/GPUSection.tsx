"use client";

import { useRef } from "react";
import { gsap, useGSAP, MM } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site, waLink } from "@/lib/site";

const specs = [
  ["GAMING", "High-FPS esports and AAA gaming builds"],
  ["CREATION", "Editing, rendering and design workloads"],
  ["CAD / AI", "Workstation acceleration for professionals"],
  ["UPGRADES", "Fit, drivers and thermals handled in-store"],
] as const;

export function GPUSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ desktop: MM.desktop, mobile: MM.mobile }, (ctx) => {
        const isMobile = Boolean(ctx.conditions?.mobile);

        // GPU flies in from outside the viewport and pushes toward the camera
        gsap.fromTo(
          q("[data-gpu]"),
          { x: isMobile ? "40vw" : "55vw", rotation: 9, scale: 0.82 },
          {
            x: 0,
            rotation: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 90%", end: "center 45%", scrub: 1 },
          }
        );
        gsap.to(q("[data-gpu]"), {
          scale: isMobile ? 1.04 : 1.12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "center 45%", end: "bottom top", scrub: 1 },
        });

        gsap.from(q("[data-spec]"), {
          opacity: 0,
          x: -28,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: q("[data-specs]")[0], start: "top 80%" },
        });
      });
    },
    { scope: root }
  );

  const enquire = waLink("Hi R Computers, I'd like to enquire about graphics cards.") || "#contact";

  return (
    <section ref={root} className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-volt-deep/[0.06] blur-[120px]" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-8">
        <div>
          <p className="hud mb-4"><span className="hud-volt mr-2">//</span>GRAPHICS&nbsp;CARDS</p>
          <h2 className="display text-[clamp(2rem,5.4vw,4.2rem)] font-semibold leading-[1.02] text-ink">
            POWER WITHOUT
            <br />
            <span className="text-volt">COMPROMISE.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-dim">
            From entry-level cards to flagship GPUs, matched to your monitor, your power
            supply and your actual workload. Honest advice on what you do and don&apos;t need.
          </p>

          <ul data-specs className="mt-10 space-y-4">
            {specs.map(([k, v]) => (
              <li key={k} data-spec className="flex items-baseline gap-5 border-b border-white/[0.07] pb-4">
                <span className="hud hud-volt w-24 shrink-0">{k}</span>
                <span className="text-sm text-dim">{v}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <MagneticButton href={enquire} target={enquire.startsWith("http") ? "_blank" : undefined} variant="ghost">
              Enquire about GPUs
            </MagneticButton>
          </div>
        </div>

        <div className="relative">
          <div data-gpu className="relative will-change-transform">
            {/* light sweep */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-3xl" aria-hidden>
              <div
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
                style={{ animation: "sweep 5.5s ease-in-out infinite" }}
              />
            </div>
            <img
              src={hw.gpu.src}
              alt={hw.gpu.alt}
              width={900}
              height={340}
              loading="lazy"
              className="h-auto w-full drop-shadow-[0_60px_110px_rgba(0,0,0,0.7)]"
            />
          </div>
          <p className="hud mt-6 text-center text-[9px]">
            AVAILABLE&nbsp;AT&nbsp;{site.displayName}&nbsp;·&nbsp;{site.city.toUpperCase()}
          </p>
        </div>
      </div>
    </section>
  );
}
