"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { navLinks, site, telLink, waLink } from "@/lib/site";

/** Sticky glass navbar that compacts on scroll. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.07] bg-night/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 md:px-8 ${
          scrolled ? "h-14" : "h-20"
        }`}
      >
        <a href="#home" className="display flex items-baseline gap-2 text-[15px] font-bold tracking-[0.18em] text-ink">
          R&nbsp;COMPUTERS
          <span className="hidden text-[9px] font-normal tracking-[0.3em] text-faint sm:inline">
            DVG
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] font-medium tracking-wide text-dim transition-colors hover:text-volt"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-full border border-volt/40 px-5 py-2 text-[13px] font-medium text-volt transition-all hover:bg-volt hover:text-[#04121a] md:inline-flex"
          >
            Get a Quote
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            className="rounded-md p-2 text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 top-0 z-[-1] flex flex-col overflow-y-auto bg-night/[0.97] px-6 pb-8 pt-24 backdrop-blur-2xl transition-all duration-400 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul>
          {navLinks.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              className={`border-b border-white/[0.06] transition-all duration-400 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="display flex items-center justify-between py-3.5 text-[19px] font-medium text-ink transition-colors active:text-volt"
              >
                {l.label}
                <span className="hud text-[9px]">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-semibold text-[#04121a]"
        >
          Get a Quote <ArrowRight className="h-4 w-4" />
        </a>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {telLink() ? (
            <a
              href={telLink()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-[13px] font-medium text-ink"
            >
              <Phone className="h-4 w-4 text-volt" /> Call
            </a>
          ) : null}
          {waLink("Hi R Computers, I have an enquiry.") ? (
            <a
              href={waLink("Hi R Computers, I have an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-[13px] font-medium text-ink"
            >
              <MessageCircle className="h-4 w-4 text-volt" /> WhatsApp
            </a>
          ) : null}
        </div>

        <p className="hud mt-8 text-center text-[9px]">
          {site.city.toUpperCase()}&nbsp;•&nbsp;{site.region.toUpperCase()}
        </p>
      </div>
    </header>
  );
}
