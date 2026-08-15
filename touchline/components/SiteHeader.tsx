"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Analysis", href: "#analysis" },
  { label: "Pricing", href: "#pricing" },
  { label: "Questions", href: "#questions" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The hero is a dark photograph, so the bar starts transparent and picks up
  // the paper background once it has left the image.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !scrolled && !open;

  return (
    <header
      className={
        "fixed top-0 right-0 left-0 z-50 transition-colors duration-200 " +
        (onDark
          ? "border-b border-transparent"
          : "border-b border-line-soft bg-paper/95 backdrop-blur-sm")
      }
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-10">
        <div className="flex h-[68px] items-center justify-between lg:h-[76px]">
          <a
            href="#top"
            className={
              "font-serif text-[1.375rem] leading-none tracking-[-0.01em] transition-colors duration-150 " +
              (onDark ? "text-shell hover:text-[#e6ddd0]" : "text-ink hover:text-clay")
            }
          >
            Touchline
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  "cursor-pointer text-[0.9375rem] transition-colors duration-150 " +
                  (onDark
                    ? "text-[#ddd5c9] hover:text-shell"
                    : "text-ink-70 hover:text-ink")
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a
              href="#top"
              className={
                "cursor-pointer text-[0.9375rem] transition-colors duration-150 " +
                (onDark
                  ? "text-[#ddd5c9] hover:text-shell"
                  : "text-ink-70 hover:text-ink")
              }
            >
              Sign in
            </a>
            <a
              href="#demo"
              className={
                "inline-flex cursor-pointer items-center rounded-[3px] px-[18px] py-[11px] text-[0.9375rem] font-medium transition-colors duration-150 " +
                (onDark
                  ? "bg-shell text-ink hover:bg-[#e6ddd0]"
                  : "bg-deep text-shell hover:bg-ink")
              }
            >
              Send us a match
            </a>
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={
              "-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] transition-colors duration-150 lg:hidden " +
              (onDark ? "text-shell" : "text-ink hover:bg-stone")
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <path d="M4.5 4.5l11 11" />
                  <path d="M15.5 4.5l-11 11" />
                </>
              ) : (
                <>
                  <path d="M3 6h14" />
                  <path d="M3 10h14" />
                  <path d="M3 14h14" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line-soft bg-paper lg:hidden"
        >
          <nav className="mx-auto flex w-full max-w-[1200px] flex-col px-6 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer border-b border-line-soft py-3.5 text-[1rem] text-ink-70 transition-colors duration-150 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demo"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center rounded-[3px] bg-deep px-5 py-3 text-[1rem] font-medium text-shell"
            >
              Send us a match
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
