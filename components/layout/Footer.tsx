"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { CONTACT_DETAILS, FOOTER_CONTENT } from "@/lib/data/contact";
import { NAV_ITEMS } from "@/lib/portfolio-data";

/**
 * Portfolio footer with brand identity, section navigation, verified contact links,
 * dynamic copyright year, and accessible smooth back-to-top button.
 */
export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setCurrentYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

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
    <footer className="border-t border-border-default bg-canvas text-navy">
      <Container size="lg">
        <div className="py-10 sm:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* Identity & Closing Statement */}
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <span className="relative inline-flex size-8 items-center justify-center rounded-lg bg-navy text-xs font-bold tracking-wider text-canvas">
                  PS
                  <span
                    className="absolute -top-0.5 -right-0.5 size-2 rounded-full border border-canvas bg-violet"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-bold tracking-[-0.015em] text-navy sm:text-base">
                    {FOOTER_CONTENT.name}
                  </p>
                  <p className="text-xs font-medium text-slate-muted">
                    {FOOTER_CONTENT.role}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-muted">
                {FOOTER_CONTENT.closingMessage}
              </p>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="rounded-md py-1 text-sm font-medium text-slate-muted transition-colors duration-150 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Direct Links & Back to Top */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_DETAILS.emailHref}
                aria-label={`Email ${FOOTER_CONTENT.name}`}
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border-default bg-surface text-navy transition-all duration-150 hover:border-violet/45 hover:bg-violet-soft/60 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_DETAILS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FOOTER_CONTENT.name} on LinkedIn`}
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border-default bg-surface text-navy transition-all duration-150 hover:border-violet/45 hover:bg-violet-soft/60 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <LinkedinIcon className="size-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleBackToTop}
                aria-label="Back to top"
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border-default bg-surface px-4 text-xs font-semibold text-navy shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-violet/45 hover:bg-violet-soft/60 hover:text-violet-ink active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
              >
                <span>Back to top</span>
                <ArrowUp className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-slate-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {currentYear} {FOOTER_CONTENT.name}. All rights reserved.
            </p>
            <p className="font-medium text-navy/75">
              {FOOTER_CONTENT.role} · Quality Engineering Portfolio
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
