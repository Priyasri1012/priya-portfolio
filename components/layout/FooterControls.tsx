"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Minimal client island for the accessible smooth Back-to-top action.
 */
export function FooterBackToTopButton() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label="Back to top"
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border-default bg-surface px-4 text-xs font-semibold text-navy shadow-xs transition-[transform,border-color,background-color,color] duration-150 hover:-translate-y-0.5 hover:border-violet-vivid/45 hover:bg-violet-soft/60 hover:text-violet-ink active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
    >
      <span>Back to top</span>
      <ArrowUp className="size-3.5" aria-hidden="true" />
    </button>
  );
}

/**
 * Minimal client island rendering the current copyright year without turning
 * the entire footer into a client component (cacheComponents safe).
 */
export function FooterYear() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return <>{year}</>;
}
