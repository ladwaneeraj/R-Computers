"use client";

import { useRef } from "react";
import { gsap, useGSAP, MM } from "@/lib/gsap";
import { hw, type HardwareKey } from "@/lib/hardware";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface Stage {
  key: HardwareKey;
  name: string;
  spec: string;
  ghost: string;
  /** -1 flies left→right, 1 flies right→left */
  dir: 1 | -1;
  size: string;
  rotFrom: number;
  rotTo: number;
  /** vertical arc offset in vh */
  arc: number;
}

const stages: Stage[] = [
  { key: "motherboard", name: "MOTHERBOARD", spec: "THE FOUNDATION · EVERY SIGNAL STARTS HERE", ghost: "CORE", dir: -1, size: "w-[52vmin]", rotFrom: -7, rotTo: 5, arc: -6 },
  { key: "cpu", name: "PROCESSOR", spec: "MULTI-CORE COMPUTE · DESKTOP AND WORKSTATION", ghost: "POWER", dir: 1, size: "w-[34vmin]", rotFrom: 10, rotTo: -12, arc: 5 },
  { key: "gpu", name: "GRAPHICS", spec: "GAMING · CREATION · CAD ACCELERATION", ghost: "RENDER", dir: -1, size: "w-[64vmin]", rotFrom: -5, rotTo: 6, arc: -4 },
  { key: "ram", name: "MEMORY", spec: "DDR4 / DDR5 MODULES · EVERY CAPACITY", ghost: "SPEED", dir: 1, size: "w-[48vmin]", rotFrom: 6, rotTo: -6, arc: 6 },
  { key: "ssd", name: "STORAGE", spec: "NVMe · SSD · HDD · DATA MIGRATION", ghost: "STORE", dir: -1, size: "w-[46vmin]", rotFrom: -80, rotTo: 8, arc: 0 },
  { key: "fan", name: "COOLING", spec: "AIRFLOW AND THERMALS DONE RIGHT", ghost: "FLOW", dir: 1, size: "w-[34vmin]", rotFrom: 40, rotTo: -220, arc: -10 },
];

/** Loose exploded-PC cluster the parts settle into at the end. */
const finale: Record<string, { x: number; y: number; r: number; s: number }> = {
  motherboard: { x: 0, y: -2, r: 0, s: 0.66 },
  cpu: { x: -24, y: -26, r: -10, s: 0.5 },
  gpu: { x: 2, y: 30, r: -4, s: 0.62 },
  ram: { x: 27, y: -22, r: 12, s: 0.52 },
  ssd: { x: 30, y: 18, r: 6, s: 0.5 },
  fan: { x: -28, y: 22, r: 20, s: 0.5 },
};

export function HardwareScrollExperience() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      const build = (isMobile: boolean) => {
        const vw = () => window.innerWidth;
        const stageEls = q("[data-fly]");
        const captions = q("[data-caption]");
        const ghosts = q("[data-ghost]");
        const D = isMobile ? 0.62 : 0.78; // travel distance as a fraction of vw

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: isMobile ? "+=2800" : "+=4600",
            scrub: 1,
            pin: q("[data-stage]")[0],
            pinSpacing: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Intro title gives way to the flight sequence
        tl.to(q("[data-intro]"), { opacity: 0, scale: 0.9, yPercent: -14, duration: 0.55 }, 0.35);

        stages.forEach((s, i) => {
          const el = stageEls[i];
          const cap = captions[i];
          const ghost = ghosts[i];
          const t0 = 0.75 + i * 1.05;

          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: () => s.dir * -1 * vw() * D,
            y: 0,
            rotation: s.rotFrom,
            scale: isMobile ? 0.72 : 0.86,
            force3D: true,
          });

          // in: fly to centre
          tl.to(el, { x: 0, y: `${s.arc}vh`, rotation: (s.rotFrom + s.rotTo) / 2, scale: isMobile ? 0.9 : 1.04, duration: 0.55, ease: "none" }, t0);
          // out: continue across, except the last few frames pull into the finale cluster
          tl.to(el, { x: () => s.dir * vw() * D, y: 0, rotation: s.rotTo, scale: isMobile ? 0.7 : 0.85, duration: 0.55, ease: "none" }, t0 + 0.55);

          tl.fromTo(cap, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.22 }, t0 + 0.18)
            .to(cap, { opacity: 0, y: -22, duration: 0.2 }, t0 + 0.78);

          if (!isMobile) {
            tl.fromTo(
              ghost,
              { xPercent: 6, opacity: 0 },
              { xPercent: -6, opacity: 0.85, duration: 0.6, ease: "none" },
              t0 - 0.05
            ).to(ghost, { opacity: 0, duration: 0.35 }, t0 + 0.72);
          }
        });

        // Finale: every part flies back in and settles into an exploded cluster
        const tF = 0.75 + stages.length * 1.05 + 0.2;
        stages.forEach((s, i) => {
          const f = finale[s.key];
          tl.to(
            stageEls[i],
            {
              x: () => (vw() * f.x) / 100,
              y: `${f.y}vh`,
              rotation: f.r,
              scale: isMobile ? f.s * 0.82 : f.s,
              duration: 0.9,
              ease: "power2.inOut",
            },
            tF + i * 0.04
          );
        });
        tl.fromTo(q("[data-outro]"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.5 }, tF + 0.55);
        tl.to({}, { duration: 0.45 }); // hold the finished cluster

        // progress rail
        const bar = q("[data-rail-bar]")[0];
        if (bar && tl.scrollTrigger) {
          const st = tl.scrollTrigger;
          const update = () => gsap.set(bar, { scaleY: st.progress });
          st.animation?.eventCallback("onUpdate", update);
        }
      };

      mm.add(MM.desktop, () => build(false));
      mm.add(MM.mobile, () => build(true));
    },
    { scope: root, dependencies: [reduced] }
  );

  /* Reduced motion: a calm static grid instead of the flight */
  if (reduced) {
    return (
      <section id="technology" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8">
        <p className="hud mb-4"><span className="hud-volt mr-2">//</span>SIGNATURE&nbsp;EXPERIENCE</p>
        <h2 className="display text-4xl font-semibold md:text-6xl">TECHNOLOGY, UP CLOSE.</h2>
        <div className="mt-14 grid grid-cols-2 gap-10 md:grid-cols-3">
          {stages.map((s) => (
            <figure key={s.key} className="text-center">
              <img src={hw[s.key].src} alt={hw[s.key].alt} className="mx-auto h-36 w-auto object-contain" loading="lazy" />
              <figcaption className="hud mt-4">{s.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={root} id="technology" className="relative">
      <div data-stage className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />

        {/* intro */}
        <div data-intro className="relative z-10 px-6 text-center">
          <p className="hud mb-5"><span className="hud-volt mr-2">//</span>SIGNATURE&nbsp;EXPERIENCE</p>
          <h2 className="display text-[clamp(2.4rem,7vw,6rem)] font-bold leading-none text-ink">
            TECHNOLOGY,
            <br />
            <span className="text-volt">UP CLOSE.</span>
          </h2>
          <p className="hud mt-7 opacity-70">KEEP&nbsp;SCROLLING</p>
        </div>

        {/* ghost words */}
        {stages.map((s) => (
          <div
            key={`g-${s.key}`}
            data-ghost
            aria-hidden
            className="text-stroke display pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 select-none text-[22vw] font-bold leading-none opacity-0 md:block"
          >
            {s.ghost}
          </div>
        ))}

        {/* flying hardware */}
        {stages.map((s) => (
          <div key={s.key} data-fly className="absolute left-1/2 top-1/2 z-10 will-change-transform">
            <img
              src={hw[s.key].src}
              alt={hw[s.key].alt}
              className={`${s.size} h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]`}
              loading="lazy"
            />
          </div>
        ))}

        {/* captions */}
        {stages.map((s, i) => (
          <div key={`c-${s.key}`} data-caption className="absolute bottom-[9%] left-1/2 z-20 w-[min(90vw,560px)] -translate-x-1/2 text-center opacity-0">
            <p className="hud hud-volt">{String(i + 1).padStart(2, "0")}</p>
            <p className="display mt-1 text-2xl font-semibold tracking-wide text-ink md:text-3xl">{s.name}</p>
            <p className="hud mt-2">{s.spec}</p>
          </div>
        ))}

        {/* outro */}
        <div data-outro className="absolute bottom-[7%] left-1/2 z-20 w-full -translate-x-1/2 px-6 text-center opacity-0">
          <p className="display text-2xl font-semibold text-ink md:text-4xl">
            EVERY PART. <span className="text-volt">ONE PLACE.</span>
          </p>
          <p className="mt-2 text-sm text-dim">Sourced, fitted and supported at R Computers, Davangere.</p>
        </div>

        {/* progress rail */}
        <div className="absolute right-5 top-1/2 z-20 hidden h-40 w-px -translate-y-1/2 bg-white/10 md:block" aria-hidden>
          <div data-rail-bar className="h-full w-px origin-top scale-y-0 bg-volt" />
        </div>
      </div>
    </section>
  );
}
