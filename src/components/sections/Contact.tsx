"use client";

import { useRef, useState, type FormEvent } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { site, waLink, telLink } from "@/lib/site";

const requirements = [
  "Computer", "Laptop", "Gaming PC", "CCTV", "Printer", "Networking", "Repair", "Accessories", "Other",
];

const inputCls =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[15px] text-ink placeholder:text-faint outline-none transition-colors focus:border-volt/60 focus:bg-white/[0.05]";

/**
 * Static-site enquiry form: submissions open WhatsApp with a prefilled
 * message to the shop. No backend required.
 */
export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      gsap.from(gsap.utils.selector(root)("[data-ct]"), {
        opacity: 0,
        y: 34,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root }
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "Hi R Computers, new enquiry from the website:",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("email") ? `Email: ${f.get("email")}` : "",
      `Requirement: ${f.get("requirement")}`,
      f.get("message") ? `Details: ${f.get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = waLink(msg);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      setSent(true);
    }
  };

  const wa = waLink("Hi R Computers, I have an enquiry.");
  const tel = telLink();

  return (
    <section ref={root} id="contact" className="relative overflow-hidden border-t border-white/[0.06] bg-[#04050a] py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-volt-deep/[0.05] blur-[130px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="CONTACT"
          title="TELL US WHAT YOU NEED."
          sub="Send an enquiry and it lands straight on our WhatsApp, or call and talk to a person."
          align="center"
        />

        <div className="mx-auto mt-14 max-w-2xl">
          <form data-ct onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder="Name" aria-label="Name" className={inputCls} />
            <input name="phone" required type="tel" placeholder="Phone" aria-label="Phone" className={inputCls} />
            <input name="email" type="email" placeholder="Email (optional)" aria-label="Email" className={`${inputCls} sm:col-span-2`} />
            <select name="requirement" required aria-label="Requirement" defaultValue="" className={`${inputCls} sm:col-span-2 [&>option]:bg-panel`}>
              <option value="" disabled>
                What do you need?
              </option>
              {requirements.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <textarea name="message" rows={4} placeholder="Anything else we should know? (optional)" aria-label="Message" className={`${inputCls} resize-none sm:col-span-2`} />

            {wa ? (
              <div className="sm:col-span-2">
                <MagneticButton type="submit" className="w-full">
                  <Send className="h-4 w-4" /> Send Enquiry
                </MagneticButton>
                {sent ? (
                  <p className="mt-3 text-center text-sm text-volt">
                    WhatsApp should have opened with your message — just press send there.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-center text-sm text-dim sm:col-span-2">
                Direct enquiries are being set up. For now, reach us through our{" "}
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-volt underline underline-offset-4">
                  Google Maps listing
                </a>
                .
              </p>
            )}
          </form>

          {(wa || tel) && (
            <div data-ct className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {wa ? (
                <MagneticButton href={wa} target="_blank" variant="ghost">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </MagneticButton>
              ) : null}
              {tel ? (
                <MagneticButton href={tel} variant="ghost">
                  <Phone className="h-4 w-4" /> Call R Computers
                </MagneticButton>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
