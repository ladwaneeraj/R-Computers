"use client";

import { useRef } from "react";
import {
  Laptop, Monitor, Cpu, Disc3, ShieldAlert, DatabaseBackup, Printer, Cctv, Network,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { waLink } from "@/lib/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

const services = [
  { icon: Laptop, label: "Laptop repair" },
  { icon: Monitor, label: "Desktop repair" },
  { icon: Cpu, label: "Hardware replacement" },
  { icon: Disc3, label: "OS installation" },
  { icon: ShieldAlert, label: "Virus & malware cleanup" },
  { icon: DatabaseBackup, label: "Data recovery" },
  { icon: Printer, label: "Printer repair" },
  { icon: Cctv, label: "CCTV troubleshooting" },
  { icon: Network, label: "Networking support" },
];

const steps = [
  ["01", "DIAGNOSE", "We find the actual fault, not the convenient one."],
  ["02", "IDENTIFY", "You get a clear explanation and estimate first."],
  ["03", "REPAIR", "Fixed with quality parts. Nothing swapped without asking."],
  ["04", "TEST", "Stress-tested before it leaves the bench."],
  ["05", "DELIVER", "Handed back working, with straight answers."],
] as const;

const diagLines = [
  ["POWER RAIL", "OK"],
  ["MEMORY TEST", "OK"],
  ["STORAGE HEALTH", "OK"],
  ["THERMALS", "ATTENTION"],
  ["FAN CURVE", "REBALANCED"],
] as const;

export function RepairSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);

      if (!reduced) {
        // looping diagnostic readout
        const lines = q("[data-diag-line]");
        const bar = q("[data-diag-bar]")[0];
        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.6,
          scrollTrigger: { trigger: q("[data-diag]")[0], start: "top 85%", toggleActions: "play pause resume pause" },
        });
        tl.set(lines, { opacity: 0.12 })
          .set(bar, { scaleX: 0 });
        lines.forEach((line, i) => {
          tl.to(line, { opacity: 1, duration: 0.22 }, i * 0.55)
            .to(bar, { scaleX: (i + 1) / lines.length, duration: 0.5, ease: "power1.inOut" }, i * 0.55);
        });

        // workflow line draws with scroll
        gsap.fromTo(
          q("[data-flow-line]"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: q("[data-flow]")[0], start: "top 70%", end: "bottom 55%", scrub: 1 },
          }
        );
        q("[data-step]").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            x: 30,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 78%" },
          });
        });
      }

      gsap.from(q("[data-svc]"), {
        opacity: 0,
        y: 22,
        stagger: 0.06,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: q("[data-svc-grid]")[0], start: "top 85%" },
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  const cta = waLink("Hi R Computers, I'd like to book a repair.") || "#contact";

  return (
    <section ref={root} id="repair" className="relative overflow-hidden bg-[#04050a] py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="SERVICE & REPAIR"
          title="WHEN TECHNOLOGY STOPS. WE START."
          sub="Bring in anything with a plug and a problem. Clear diagnosis, honest estimates, quality parts."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          {/* diagnostic visual */}
          <div>
            <div data-diag className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-panel p-7 md:p-10">
              <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
              <div className="relative">
                <img src={hw.laptop.src} alt="Laptop under diagnosis at the repair bench" width={720} height={480} loading="lazy" className="mx-auto h-auto w-full max-w-md drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]" />

                {/* diagnostic overlay */}
                <div className="glass mx-auto -mt-8 w-full max-w-sm rounded-lg p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="hud text-[10px] text-ink">R&nbsp;DIAGNOSTICS</p>
                    <span className="hud hud-volt flex items-center gap-1.5 text-[9px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-volt" style={{ animation: "blink 1.2s steps(1) infinite" }} />
                      RUNNING
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {diagLines.map(([k, v]) => (
                      <li key={k} data-diag-line className="flex items-center justify-between font-mono text-[11px] tracking-wider">
                        <span className="text-dim">{k}</span>
                        <span className={v === "OK" ? "text-volt" : "text-amber-300"}>{v}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 h-1 w-full overflow-hidden rounded bg-white/10">
                    <div data-diag-bar className="h-full w-full origin-left bg-volt" style={{ transform: "scaleX(0)" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* services grid */}
            <ul data-svc-grid className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {services.map((s) => (
                <li key={s.label} data-svc className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-3">
                  <s.icon className="h-4 w-4 shrink-0 text-volt" />
                  <span className="text-[13px] text-dim">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* workflow */}
          <div data-flow className="relative pl-9">
            <div className="absolute bottom-3 left-[10px] top-3 w-px bg-white/10" aria-hidden>
              <div data-flow-line className="h-full w-px origin-top bg-volt" />
            </div>
            <ol className="space-y-11">
              {steps.map(([no, name, desc]) => (
                <li key={no} data-step className="relative">
                  <span className="absolute -left-9 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-volt/50 bg-night">
                    <span className="h-1.5 w-1.5 rounded-full bg-volt" />
                  </span>
                  <p className="hud hud-volt">{no}</p>
                  <h3 className="display mt-1 text-2xl font-semibold tracking-wide text-ink">{name}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-dim">{desc}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12">
              <MagneticButton href={cta} target={cta.startsWith("http") ? "_blank" : undefined}>
                Book a Repair
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
