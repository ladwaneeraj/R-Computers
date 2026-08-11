"use client";

import { useRef } from "react";
import { Camera, HardDrive, Moon, Smartphone, Wrench, MonitorPlay } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hw } from "@/lib/hardware";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { waLink } from "@/lib/site";

const features = [
  { icon: Camera, label: "HD / 4K CCTV cameras" },
  { icon: HardDrive, label: "DVR & NVR recorders" },
  { icon: Moon, label: "IR night vision" },
  { icon: Smartphone, label: "Remote viewing on your phone" },
  { icon: MonitorPlay, label: "Live monitoring setups" },
  { icon: Wrench, label: "Professional installation" },
];

const badges = ["LIVE MONITORING", "24/7 SECURITY", "REMOTE ACCESS"];

export function CCTVSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-cctv-cam]"), {
        opacity: 0,
        scale: 0.88,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from(q("[data-cctv-item]"), {
        opacity: 0,
        x: 26,
        stagger: 0.09,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: q("[data-cctv-list]")[0], start: "top 82%" },
      });
    },
    { scope: root }
  );

  const cta = waLink("Hi R Computers, I'd like a CCTV consultation.") || "#contact";

  return (
    <section ref={root} id="cctv" className="relative overflow-hidden bg-[#030409] py-28 md:py-40">
      {/* surveillance atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(63,216,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(63,216,255,0.04) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
        aria-hidden
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:grid-cols-2 md:px-8">
        {/* camera viewport */}
        <div data-cctv-cam className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05070d] p-8 md:p-12">
            {/* scanning line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-transparent via-volt/[0.09] to-transparent" style={{ animation: "scanline 6s linear infinite" }} aria-hidden />
            {/* viewfinder corners */}
            <div className="pointer-events-none absolute inset-4 z-10" aria-hidden>
              <span className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-volt/60" />
              <span className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-volt/60" />
              <span className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-volt/60" />
              <span className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-volt/60" />
            </div>
            {/* REC + timestamp */}
            <div className="absolute left-7 top-7 z-20 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" style={{ animation: "blink 1.3s steps(1) infinite" }} />
              <span className="hud text-[10px] text-ink">REC</span>
            </div>
            <p className="hud absolute right-7 top-7 z-20 text-[10px]">CAM 01 · {`{LIVE}`}</p>

            <img src={hw.cctv.src} alt={hw.cctv.alt} width={640} height={420} loading="lazy" className="relative mx-auto h-auto w-full max-w-md drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]" />

            <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-2">
              {badges.map((b) => (
                <span key={b} className="hud rounded-sm border border-volt/30 bg-volt/[0.06] px-3 py-1.5 text-[9px] text-volt">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* copy */}
        <div>
          <p className="hud mb-4"><span className="hud-volt mr-2">//</span>SURVEILLANCE&nbsp;&amp;&nbsp;SECURITY</p>
          <h2 className="display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.03] text-ink">
            SEE EVERYTHING.
            <br />
            <span className="text-volt">MISS NOTHING.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-dim">
            Camera systems for homes, shops, offices and industry. Planned around your
            premises, installed cleanly, and set up on your phone before we leave.
          </p>

          <ul data-cctv-list className="mt-9 grid gap-3.5 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.label} data-cctv-item className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <f.icon className="h-4 w-4 shrink-0 text-volt" />
                <span className="text-sm text-dim">{f.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <MagneticButton href={cta} target={cta.startsWith("http") ? "_blank" : undefined}>
              Get a CCTV Consultation
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
