"use client";

import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { gsap, useGSAP, MM } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Particles } from "@/components/ui/Particles";

/**
 * Floating hardware layers. depth drives mouse parallax; sx/sy/sr drive the
 * scroll-out drift (parts spread apart as the hero leaves the viewport).
 */
const parts = [
  { key: "motherboard", w: "w-[190px] sm:w-[300px] md:w-[430px]", pos: "right-[-6%] top-[10%] sm:right-[4%] sm:top-[16%]", depth: 0.5, sx: 160, sy: -120, sr: 8, rot: "-4deg", delay: 0, mobile: true },
  { key: "gpu", w: "w-[260px] md:w-[380px]", pos: "right-[24%] top-[56%]", depth: 0.9, sx: -140, sy: 160, sr: -10, rot: "5deg", delay: 0.9, mobile: false },
  { key: "cpu", w: "w-[90px] md:w-[130px]", pos: "right-[38%] top-[14%]", depth: 1.4, sx: -220, sy: -180, sr: -16, rot: "10deg", delay: 1.7, mobile: false },
  { key: "ram", w: "w-[120px] sm:w-[170px] md:w-[240px]", pos: "right-[-4%] top-[76%] sm:right-[1%] sm:top-[66%]", depth: 1.1, sx: 240, sy: 140, sr: 14, rot: "-14deg", delay: 0.4, mobile: true },
  { key: "fan", w: "w-[64px] sm:w-[90px] md:w-[130px]", pos: "right-[7%] top-[9%]", depth: 1.6, sx: 260, sy: -200, sr: 30, rot: "0deg", delay: 2.2, mobile: true },
  { key: "ssd", w: "w-[150px] md:w-[210px]", pos: "right-[34%] top-[79%]", depth: 1.3, sx: -260, sy: 200, sr: -8, rot: "8deg", delay: 1.3, mobile: false },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      // Entrance
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(q("[data-hero-word]"), { yPercent: 118, duration: 1.1, stagger: 0.09 }, 0.15)
        .from(q("[data-hero-fade]"), { opacity: 0, y: 18, duration: 0.9, stagger: 0.1 }, 0.7)
        .from(
          q("[data-hero-part]"),
          { opacity: 0, scale: 0.82, y: 60, duration: 1.3, stagger: 0.08, ease: "power3.out" },
          0.45
        );

      const mm = gsap.matchMedia();

      // Mouse parallax (fine pointers only)
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const layers = q("[data-hero-parallax]").map((el) => {
          const depth = parseFloat((el as HTMLElement).dataset.depth || "1");
          return {
            depth,
            xTo: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" }),
            yTo: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
          };
        });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          for (const l of layers) {
            l.xTo(nx * 26 * l.depth);
            l.yTo(ny * 20 * l.depth);
          }
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      // Scroll-out: hardware drifts apart, text exits upward
      mm.add(MM.desktop, () => {
        const out = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        q("[data-hero-part]").forEach((el) => {
          const d = (el as HTMLElement).dataset;
          out.to(el, { x: Number(d.sx), y: Number(d.sy), rotation: Number(d.sr), ease: "none" }, 0);
        });
        out.to(q("[data-hero-copy]"), { yPercent: -34, opacity: 0, ease: "none" }, 0);
      });

      mm.add(MM.mobile, () => {
        gsap.to(q("[data-hero-copy]"), {
          opacity: 0,
          yPercent: -20,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <Particles className="absolute inset-0 h-full w-full" />
      <div className="vignette absolute inset-0" aria-hidden />

      {/* hardware composition */}
      <div className="absolute inset-0 select-none" aria-hidden>
        {parts.map((p) => (
          <div
            key={p.key}
            data-hero-part
            data-sx={p.sx}
            data-sy={p.sy}
            data-sr={p.sr}
            className={`absolute ${p.pos} will-change-transform ${p.mobile ? "opacity-60 sm:opacity-100" : "hidden sm:block"}`}
          >
            <div data-hero-parallax data-depth={p.depth} className="will-change-transform">
              <img
                src={hw[p.key].src}
                alt=""
                width={430}
                loading="eager"
                className={`${p.w} h-auto opacity-90 drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]`}
                style={{ animation: "floaty 7.5s ease-in-out infinite", animationDelay: `${p.delay}s`, ["--float-rot" as string]: p.rot }}
              />
            </div>
          </div>
        ))}

        {/* HUD tag */}
        <div data-hero-part data-sx={120} data-sy={-60} data-sr={0} className="glass absolute right-[6%] top-[58%] hidden rounded-md px-4 py-3 md:block">
          <p className="hud flex items-center gap-2 text-[10px] text-ink">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt" style={{ animation: "blink 1.6s steps(1) infinite" }} />
            R&nbsp;COMPUTERS
          </p>
          <p className="hud mt-1 text-[9px]">DAVANGERE&nbsp;•&nbsp;KARNATAKA</p>
        </div>
      </div>

      {/* copy */}
      <div data-hero-copy className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 md:px-8">
        <p data-hero-fade className="hud mb-6">
          <span className="hud-volt mr-2">//</span>COMPUTER&nbsp;SALES&nbsp;·&nbsp;REPAIR&nbsp;·&nbsp;CCTV&nbsp;·&nbsp;NETWORKING
        </p>
        <h1 className="display text-[clamp(3rem,10vw,7.5rem)] font-bold leading-[0.96] tracking-tight">
          {["BUILD.", "REPAIR.", "PROTECT."].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.06em]">
              <span
                data-hero-word
                className={`inline-block will-change-transform ${i === 2 ? "text-volt" : "text-ink"}`}
              >
                {w}
              </span>
            </span>
          ))}
        </h1>
        <p data-hero-fade className="mt-7 max-w-xl text-base leading-relaxed text-dim md:text-lg">
          Everything your technology needs — from high-performance computers and laptops to
          CCTV, printers, networking and expert repair.
        </p>
        <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="#technology">Explore Technology</MagneticButton>
          <MagneticButton href="#repair" variant="ghost">
            Book a Repair
          </MagneticButton>
        </div>
      </div>

      {/* scroll cue */}
      <div data-hero-fade className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <a href="#technology" aria-label="Scroll to technology section" className="flex flex-col items-center gap-1.5 text-faint transition-colors hover:text-volt">
          <span className="hud text-[9px]">SCROLL</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
