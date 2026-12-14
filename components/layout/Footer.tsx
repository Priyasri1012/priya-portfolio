import { Mail } from "lucide-react";
import {
  FooterBackToTopButton,
  FooterYear,
} from "@/components/layout/FooterControls";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { CONTACT_DETAILS, FOOTER_CONTENT } from "@/lib/data/contact";
import { NAV_ITEMS } from "@/lib/portfolio-data";

/**
 * Portfolio footer rendered as a Server Component with lightweight interactive
 * client islands for the Back-to-top button and dynamic copyright year.
 */
export function Footer() {
  return (
    <footer className="relative border-t border-border-default bg-surface-subtle/60 text-navy">
      {/* Subtle signature gradient hairline divider */}
      <div
        aria-hidden="true"
        className="h-px w-full opacity-55 [background-image:var(--gradient-progress)]"
      />

      <Container size="lg">
        <div className="py-10 sm:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* Identity & Closing Statement */}
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <span className="relative inline-flex size-8 items-center justify-center rounded-xl [background-image:var(--gradient-accent)] text-xs font-bold tracking-wider text-on-violet shadow-xs">
                  PS
                  <span
                    className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-canvas bg-mint"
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
                  className="rounded-md py-1 text-sm font-medium text-slate-muted transition-colors duration-150 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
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
                className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-surface text-navy shadow-2xs transition-[border-color,background-color,color] duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/60 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_DETAILS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FOOTER_CONTENT.name} on LinkedIn`}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border-default bg-surface text-navy shadow-2xs transition-[border-color,background-color,color] duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/60 hover:text-violet-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
              >
                <LinkedinIcon className="size-4" aria-hidden="true" />
              </a>

              <FooterBackToTopButton />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-slate-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <FooterYear /> {FOOTER_CONTENT.name}. All rights reserved.
            </p>
            <p className="font-medium text-navy/80">
              {FOOTER_CONTENT.role} · Quality Engineering Portfolio
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
