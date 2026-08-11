"use client";

import { useRef } from "react";
import { Printer, Wrench, Droplets, Settings2, Building2 } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { waLink } from "@/lib/site";

const services = [
  { icon: Printer, label: "Printer sales" },
  { icon: Wrench, label: "Printer repair" },
  { icon: Droplets, label: "Cartridge & ink support" },
  { icon: Settings2, label: "Installation & setup" },
  { icon: Building2, label: "Office printer solutions" },
];

export function PrinterSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-pr-visual]"), {
        opacity: 0,
        x: -40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
      gsap.from(q("[data-pr-item]"), {
        opacity: 0,
        y: 20,
        stagger: 0.09,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: q("[data-pr-list]")[0], start: "top 85%" },
      });
    },
    { scope: root }
  );

  const cta = waLink("Hi R Computers, I'm looking for a printer.") || "#contact";

  return (
    <section ref={root} id="services" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <div className="grid items-center gap-16 md:grid-cols-2">
        {/* visual with mechanical paper feed */}
        <div data-pr-visual className="relative order-2 md:order-1">
          <div className="relative rounded-2xl border border-white/[0.07] bg-panel p-8 md:p-12">
            <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
            <div className="relative mx-auto w-full max-w-md">
              {/* animated sheet emerges from behind the scanner lid */}
              <div className="pointer-events-none absolute left-[38%] top-[-27%] h-[72%] w-[32%] overflow-hidden" aria-hidden>
                <div
                  className="absolute inset-x-0 bottom-0 h-[62%] rounded-sm bg-gradient-to-b from-white to-[#c9d0da] p-[9%]"
                  style={{ animation: "paperfeed 4.6s ease-in-out infinite" }}
                >
                  <div className="mb-[9%] h-[5%] w-4/5 rounded bg-[#8d95a1]/70" />
                  <div className="mb-[9%] h-[5%] w-full rounded bg-[#8d95a1]/70" />
                  <div className="mb-[9%] h-[5%] w-2/3 rounded bg-[#8d95a1]/70" />
                  <div className="h-[5%] w-1/2 rounded bg-[#3fa0c0]" />
                </div>
              </div>
              <img src={hw.printer.src} alt={hw.printer.alt} width={640} height={460} loading="lazy" className="relative h-auto w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />
            </div>
            <p className="hud relative mt-4 text-center text-[9px]">PRINT&nbsp;·&nbsp;SCAN&nbsp;·&nbsp;COPY&nbsp;·&nbsp;SERVICE</p>
          </div>
        </div>

        {/* copy */}
        <div className="order-1 md:order-2">
          <p className="hud mb-4"><span className="hud-volt mr-2">//</span>PRINTING&nbsp;SOLUTIONS</p>
          <h2 className="display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.03] text-ink">
            PRINT. SCAN.
            <br />
            <span className="text-volt">WORK.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-dim">
            From a single home inkjet to a fleet of office lasers: supplied at the right
            price, installed properly, and kept running with cartridges and service.
          </p>

          <ul data-pr-list className="mt-9 space-y-3">
            {services.map((s) => (
              <li key={s.label} data-pr-item className="flex items-center gap-3 border-b border-white/[0.06] pb-3">
                <s.icon className="h-4 w-4 shrink-0 text-volt" />
                <span className="text-sm text-dim">{s.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <MagneticButton href={cta} target={cta.startsWith("http") ? "_blank" : undefined} variant="ghost">
              Find the Right Printer
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
