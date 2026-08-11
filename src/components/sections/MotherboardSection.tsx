"use client";

import { useRef } from "react";
import { gsap, useGSAP, MM } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface Callout {
  label: string;
  /** dot position, % of the board image */
  x: number;
  y: number;
  /** which side the chip sits on */
  side: "left" | "right" | "top" | "bottom";
}

/** Dot coordinates match regions drawn in motherboard.svg. */
const callouts: Callout[] = [
  { label: "VRM", x: 51, y: 10, side: "top" },
  { label: "CPU", x: 48.7, y: 46, side: "left" },
  { label: "RAM", x: 83, y: 33, side: "right" },
  { label: "M.2", x: 53, y: 66, side: "left" },
  { label: "POWER", x: 93.5, y: 71.5, side: "right" },
  { label: "PCIe", x: 29, y: 82, side: "bottom" },
  { label: "CHIPSET", x: 66.5, y: 82, side: "bottom" },
];

const chipPos: Record<Callout["side"], string> = {
  left: "right-full top-1/2 -translate-y-1/2 mr-3 flex-row-reverse",
  right: "left-full top-1/2 -translate-y-1/2 ml-3",
  top: "bottom-full left-1/2 -translate-x-1/2 mb-3 flex-col-reverse items-center",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-3 flex-col items-center",
};

const linePos: Record<Callout["side"], string> = {
  left: "h-px w-6 origin-right",
  right: "h-px w-6 origin-left",
  top: "w-px h-6 origin-bottom",
  bottom: "w-px h-6 origin-top",
};

export function MotherboardSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      const build = (isMobile: boolean) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: isMobile ? "+=1800" : "+=2600",
            scrub: 1,
            pin: q("[data-stage]")[0],
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // camera: drift + slow push-in
        tl.fromTo(
          q("[data-board]"),
          { xPercent: isMobile ? 0 : -7, scale: isMobile ? 0.98 : 0.94 },
          { xPercent: isMobile ? 0 : 2, scale: isMobile ? 1.1 : 1.2, duration: 10, ease: "none" },
          0
        );

        // the heading had its moment — clear the stage for the close-up
        tl.to(q("[data-mb-head]"), { opacity: 0, y: -26, duration: 1.4 }, 1.0);

        // callouts draw in one by one
        q("[data-callout]").forEach((el, i) => {
          const t = 1.2 + i * 1.05;
          const dot = el.querySelector("[data-dot]");
          const line = el.querySelector("[data-line]");
          const text = el.querySelector("[data-text]");
          tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, t)
            .fromTo(line, { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 0.35 }, t + 0.2)
            .fromTo(text, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }, t + 0.45);
        });

        tl.fromTo(q("[data-mb-end]"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4");
        tl.to({}, { duration: 0.6 });
      };

      mm.add(MM.desktop, () => build(false));
      mm.add(MM.mobile, () => build(true));
    },
    { scope: root, dependencies: [reduced] }
  );

  const boardBlock = (
    <div data-board className="relative mx-auto w-[min(86vw,60vmin)] will-change-transform md:w-[64vmin]">
      <img src={hw.motherboard.src} alt={hw.motherboard.alt} width={760} height={760} className="h-auto w-full drop-shadow-[0_50px_100px_rgba(0,0,0,0.65)]" loading="lazy" />
      {callouts.map((c) => (
        <div key={c.label} data-callout className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
          <span data-dot className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt bg-volt/20 p-[5px] shadow-[0_0_12px_rgba(63,216,255,0.7)]" style={reduced ? undefined : { scale: 0 }} />
          <span className={`absolute flex items-center gap-0 ${chipPos[c.side]}`}>
            <span data-line className={`${linePos[c.side]} bg-volt/70`} />
            <span data-text className="hud whitespace-nowrap rounded-sm border border-white/10 bg-night/80 px-2 py-1 text-[10px] text-ink backdrop-blur-sm">
              {c.label}
            </span>
          </span>
        </div>
      ))}
    </div>
  );

  if (reduced) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
        <p className="hud mb-4"><span className="hud-volt mr-2">//</span>MOTHERBOARDS</p>
        <h2 className="display text-4xl font-semibold md:text-6xl">THE HEART OF EVERY MACHINE.</h2>
        <div className="mt-14">{boardBlock}</div>
      </section>
    );
  }

  return (
    <section ref={root} className="relative">
      <div data-stage className="relative flex h-[100svh] flex-col items-center justify-center overflow-hidden">
        <div data-mb-head className="pointer-events-none absolute inset-x-0 top-0 z-10 pt-20 text-center md:pt-24">
          <p className="hud mb-3"><span className="hud-volt mr-2">//</span>MOTHERBOARDS</p>
          <h2 className="display px-6 text-[clamp(1.8rem,4.6vw,3.6rem)] font-semibold leading-tight text-ink">
            THE HEART OF EVERY MACHINE.
          </h2>
        </div>

        {boardBlock}

        <div data-mb-end className="pointer-events-none absolute inset-x-0 bottom-[7%] px-6 text-center opacity-0">
          <p className="text-sm leading-relaxed text-dim md:text-base">
            Boards for every socket and budget. Supplied, fitted and configured in-store.
          </p>
        </div>
      </div>
    </section>
  );
}
