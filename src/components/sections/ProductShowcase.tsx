"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { hw, type HardwareKey } from "@/lib/hardware";
import { TiltCard } from "@/components/ui/TiltCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { waLink } from "@/lib/site";

interface Category {
  no: string;
  name: string;
  blurb: string;
  spec: string;
  img: HardwareKey;
}

const categories: Category[] = [
  { no: "01", name: "COMPUTERS", blurb: "Reliable desktops for home, office and business. Assembled, installed and supported locally.", spec: "DESKTOPS · ALL-IN-ONES · BUSINESS FLEETS", img: "desktop" },
  { no: "02", name: "LAPTOPS", blurb: "Laptops for study, work and play, with honest guidance on the specs that actually matter.", spec: "STUDENT · BUSINESS · CREATOR", img: "laptop" },
  { no: "03", name: "COMPONENTS", blurb: "Motherboards, processors, graphics cards, RAM, SSDs, power supplies and cabinets for new builds and upgrades.", spec: "MOTHERBOARD · CPU · GPU · RAM · SSD · PSU", img: "motherboard" },
  { no: "04", name: "GAMING", blurb: "Custom gaming rigs tuned for the games you play: clean cable work, proper thermals, no bloat.", spec: "CUSTOM RIGS · COOLING · ESPORTS-READY", img: "case" },
  { no: "05", name: "PRINTERS", blurb: "Printers, cartridges and service for homes and offices: sales, setup, refills and repair.", spec: "INKJET · LASER · CARTRIDGES · SERVICE", img: "printer" },
  { no: "06", name: "CCTV", blurb: "Complete surveillance systems: cameras, DVR/NVR recorders, professional installation and phone viewing.", spec: "HD/4K CAMERAS · DVR / NVR · INSTALLATION", img: "cctv" },
  { no: "07", name: "NETWORKING", blurb: "Routers, switches and structured LAN. Dependable Wi-Fi and wired networks for shops, offices and homes.", spec: "WI-FI · ROUTERS · LAN · SWITCHES", img: "router" },
  { no: "08", name: "ACCESSORIES", blurb: "Keyboards, mice, speakers, webcams, UPS units and every everyday essential.", spec: "KEYBOARDS · MICE · UPS · WEBCAMS · SPEAKERS", img: "accessories" },
];

export function ProductShowcase() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const rows = gsap.utils.selector(root)("[data-row]");
      rows.forEach((row) => {
        gsap.from(row.children, {
          opacity: 0,
          y: 44,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 84%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="products" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-36">
      <SectionHeading
        eyebrow="THE CATALOGUE"
        title="TECHNOLOGY FOR EVERY NEED."
        sub="Not a marketplace of a thousand listings. A curated range, chosen and stood behind by people you can actually talk to."
      />

      <div className="mt-20 space-y-24 md:space-y-32">
        {categories.map((c, i) => {
          const enquire = waLink(`Hi R Computers, I'd like to enquire about ${c.name.toLowerCase()}.`) || "#contact";
          const flip = i % 2 === 1;
          return (
            <article key={c.no} data-row className={`grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
              <div className={flip ? "md:order-2" : ""}>
                <TiltCard className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-panel p-10 md:p-14">
                  <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
                  <span className="text-stroke display absolute -right-2 -top-6 select-none text-[7rem] font-bold leading-none" aria-hidden>
                    {c.no}
                  </span>
                  <img
                    src={hw[c.img].src}
                    alt={hw[c.img].alt}
                    loading="lazy"
                    className="smooth-img relative z-10 mx-auto h-52 w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)] md:h-64"
                  />
                </TiltCard>
              </div>

              <div className={flip ? "md:order-1" : ""}>
                <p className="hud hud-volt">{c.no}</p>
                <h3 className="display mt-2 text-3xl font-semibold tracking-wide text-ink md:text-4xl">{c.name}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-dim">{c.blurb}</p>
                <p className="hud mt-5 text-[10px]">{c.spec}</p>
                <a
                  href={enquire}
                  target={enquire.startsWith("http") ? "_blank" : undefined}
                  rel={enquire.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-volt"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="block h-px w-0 bg-volt transition-all duration-300 group-hover:w-8" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
