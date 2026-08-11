import { ChevronDown } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Visible FAQ + matching schema.org FAQPage markup. Google only allows FAQ
 * rich results when the schema matches on-page content, so both render from
 * this single array. Keep answers factual — no hours, prices or claims that
 * are not in lib/site.ts.
 */
const faqs = [
  {
    q: "Where is R Computers located in Davangere?",
    a: `R Computers is at ${site.streetAddress}, ${site.city}, ${site.region} ${site.postalCode}, near College Road. Use the Get Directions button on this page for the exact Google Maps pin.`,
  },
  {
    q: "What does R Computers sell?",
    a: "Desktop computers, custom-built and gaming PCs, laptops, components (motherboards, processors, graphics cards, RAM, SSDs, power supplies, cabinets), printers, CCTV systems, networking equipment and computer accessories.",
  },
  {
    q: "Do you repair laptops and desktops?",
    a: "Yes. We handle laptop and desktop repair, hardware replacement, OS installation, virus and malware cleanup, data recovery, printer repair, CCTV troubleshooting and networking support, with clear diagnosis before any work begins.",
  },
  {
    q: "Do you install CCTV cameras in Davangere?",
    a: "Yes. We plan, supply and install complete CCTV systems for homes, shops and offices, including DVR/NVR recorders, night-vision cameras and remote viewing on your phone.",
  },
  {
    q: "Can you build a custom gaming PC?",
    a: "Yes. We build custom PCs matched to your budget and the games or software you actually run, assembled and tested in-store.",
  },
  {
    q: "How do I contact R Computers?",
    a: `Call ${site.phone}, send a WhatsApp message, or use the enquiry form on this page. You can also find us on Google Maps.`,
  },
];

export function FAQSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-24 md:px-8 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="hud mb-4 text-center">
        <span className="hud-volt mr-2">//</span>COMMON&nbsp;QUESTIONS
      </p>
      <h2 className="display text-center text-3xl font-semibold text-ink md:text-5xl">
        GOOD TO KNOW.
      </h2>

      <div className="mt-12 space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl border border-white/[0.07] bg-panel px-6 transition-colors open:border-volt/25"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-4 w-4 shrink-0 text-volt transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="pb-6 text-sm leading-relaxed text-dim">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
