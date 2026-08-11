"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Props {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  id?: string;
}

/**
 * Eyebrow + masked-reveal display heading. Each word rises out of an
 * overflow-hidden mask as the section scrolls into view.
 */
export function SectionHeading({ eyebrow, title, sub, align = "left", id }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll<HTMLElement>("[data-word]");
      if (!words?.length) return;
      gsap.from(words, {
        yPercent: 115,
        duration: 0.9,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
      gsap.from(ref.current!.querySelectorAll("[data-fade]"), {
        opacity: 0,
        y: 14,
        duration: 0.8,
        delay: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 82%" },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} id={id} className={align === "center" ? "text-center" : ""}>
      <p data-fade className="hud mb-4">
        <span className="hud-volt mr-2">//</span>
        {eyebrow}
      </p>
      <h2 className="display text-[clamp(2rem,5.4vw,4.4rem)] font-semibold leading-[1.02] text-ink">
        {title.split(" ").map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span data-word className="inline-block will-change-transform">
              {w}
            </span>
            {i < title.split(" ").length - 1 ? " " : ""}
          </span>
        ))}
      </h2>
      {sub ? (
        <p
          data-fade
          className={`mt-5 max-w-xl text-base leading-relaxed text-dim ${align === "center" ? "mx-auto" : ""}`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
