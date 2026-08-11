"use client";

import { useRef } from "react";
import { gsap, useGSAP, MM } from "@/lib/gsap";
import { hw, type HardwareKey } from "@/lib/hardware";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { waLink } from "@/lib/site";

interface Part {
  key: HardwareKey;
  label: string;
  /** scattered start position, vw/vh offsets from centre */
  sx: number;
  sy: number;
  sr: number;
  size: string;
}

const parts: Part[] = [
  { key: "gpu", label: "GPU", sx: -34, sy: -22, sr: -14, size: "w-[30vmin]" },
  { key: "cpu", label: "CPU", sx: 30, sy: -26, sr: 12, size: "w-[13vmin]" },
  { key: "motherboard", label: "MOTHERBOARD", sx: -36, sy: 16, sr: 8, size: "w-[26vmin]" },
  { key: "ram", label: "RAM", sx: 36, sy: -4, sr: -18, size: "w-[20vmin]" },
  { key: "ssd", label: "SSD", sx: -14, sy: -19, sr: 16, size: "w-[17vmin]" },
  { key: "psu", label: "PSU", sx: 24, sy: 24, sr: -8, size: "w-[16vmin]" },
  { key: "fan", label: "COOLING", sx: -30, sy: -2, sr: 24, size: "w-[12vmin]" },
];

export function PCAssembly() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      const build = (isMobile: boolean) => {
        const vw = () => window.innerWidth / 100;
        const vh = () => window.innerHeight / 100;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: isMobile ? "+=2200" : "+=3200",
            scrub: 1,
            pin: q("[data-stage]")[0],
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        const scatter = isMobile ? 0.55 : 1;
        q("[data-part]").forEach((el, i) => {
          const p = parts[i];
          gsap.set(el, {
            xPercent: -50,
            yPercent: -50,
            x: () => p.sx * scatter * vw(),
            y: () => p.sy * scatter * vh(),
            rotation: p.sr,
            force3D: true,
          });
        });

        // intro copy holds, then dissolves
        tl.to(q("[data-asm-intro]"), { opacity: 0, y: -30, duration: 0.6 }, 0.5);

        // parts converge into the cabinet, one after another
        q("[data-part]").forEach((el, i) => {
          const t = 0.7 + i * 0.55;
          tl.to(el, { x: 0, y: () => 2 * vh(), rotation: 0, scale: 0.3, duration: 1.0, ease: "power2.in" }, t);
          tl.to(el, { opacity: 0, scale: 0.16, duration: 0.18 }, t + 0.92);
          const tag = el.querySelector("[data-part-tag]");
          if (tag) tl.to(tag, { opacity: 0, duration: 0.2 }, t + 0.5);
        });

        // cabinet absorbs everything and lights up
        tl.fromTo(q("[data-case]"), { scale: 0.92, opacity: 0.9 }, { scale: 1, opacity: 1, duration: 3, ease: "none" }, 1);
        tl.fromTo(q("[data-case-glow]"), { opacity: 0 }, { opacity: 1, duration: 1.6 }, "-=2");

        // finale copy
        tl.fromTo(q("[data-asm-done]"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.9");
        tl.to({}, { duration: 0.5 });
      };

      mm.add(MM.desktop, () => build(false));
      mm.add(MM.mobile, () => build(true));
    },
    { scope: root, dependencies: [reduced] }
  );

  const talk = waLink("Hi R Computers, I'd like to build a custom PC.") || "#contact";

  if (reduced) {
    return (
      <section id="build" className="mx-auto max-w-7xl px-5 py-28 text-center md:px-8">
        <p className="hud mb-4"><span className="hud-volt mr-2">//</span>CUSTOM&nbsp;BUILDS</p>
        <h2 className="display text-4xl font-semibold md:text-6xl">YOUR MACHINE. COMPLETE.</h2>
        <p className="mx-auto mt-5 max-w-lg text-dim">
          Every component chosen for your budget and workload, assembled and tested in-store.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton href={talk} target={talk.startsWith("http") ? "_blank" : undefined}>
            Talk to R Computers
          </MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} id="build" className="relative">
      <div data-stage className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div className="grid-bg absolute inset-0" aria-hidden />

        {/* intro */}
        <div data-asm-intro className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-20 text-center md:pt-24">
          <p className="hud mb-3"><span className="hud-volt mr-2">//</span>CUSTOM&nbsp;BUILDS</p>
          <h2 className="display px-6 text-[clamp(1.9rem,4.8vw,3.8rem)] font-semibold text-ink">
            BUILD YOUR MACHINE.
          </h2>
          <p className="hud mt-3 opacity-70">SCROLL&nbsp;TO&nbsp;ASSEMBLE</p>
        </div>

        {/* cabinet */}
        <div data-case className="relative z-0 will-change-transform">
          <div data-case-glow className="absolute inset-0 -z-10 scale-125 rounded-full bg-volt/[0.10] blur-[90px]" aria-hidden />
          <img src={hw.case.src} alt={hw.case.alt} width={420} height={640} loading="lazy" className="h-[62vmin] w-auto drop-shadow-[0_60px_120px_rgba(0,0,0,0.7)]" />
        </div>

        {/* floating parts */}
        {parts.map((p) => (
          <div key={p.key} data-part className="absolute left-1/2 top-1/2 z-10 will-change-transform">
            <img src={hw[p.key].src} alt="" aria-hidden loading="lazy" className={`${p.size} h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]`} />
            <p data-part-tag className="hud mt-2 text-center text-[9px]">{p.label}</p>
          </div>
        ))}

        {/* finale */}
        <div data-asm-done className="absolute inset-x-0 bottom-[8%] z-20 px-6 text-center opacity-0">
          <h3 className="display text-[clamp(1.8rem,4.4vw,3.4rem)] font-semibold text-ink">
            YOUR MACHINE. <span className="text-volt">COMPLETE.</span>
          </h3>
          <div className="pointer-events-auto mt-6 flex justify-center">
            <MagneticButton href={talk} target={talk.startsWith("http") ? "_blank" : undefined}>
              Talk to R Computers
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
