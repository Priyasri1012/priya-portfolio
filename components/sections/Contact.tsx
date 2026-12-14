"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import {
  CONTACT_CHANNELS,
  CONTACT_DETAILS,
  CONTACT_INTRO,
  type ContactChannel,
} from "@/lib/data/contact";

const CHANNEL_ICONS: Record<
  ContactChannel["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  email: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
};

const CHANNEL_STYLES: Record<
  ContactChannel["accent"],
  {
    iconBox: string;
    cardHover: string;
    indicator: string;
  }
> = {
  violet: {
    iconBox: "bg-violet-soft text-violet-ink border border-violet-vivid/30",
    cardHover: "hover:border-violet-vivid/45",
    indicator: "bg-violet-vivid",
  },
  mint: {
    iconBox: "bg-mint-soft text-mint-ink border border-mint/40",
    cardHover: "hover:border-mint/65",
    indicator: "bg-mint",
  },
  coral: {
    iconBox: "bg-coral-soft text-coral-ink border border-coral/35",
    cardHover: "hover:border-coral/55",
    indicator: "bg-coral",
  },
};

/**
 * Contact section inviting recruiters and collaborators to reach out via
 * verified resume channels (Email, LinkedIn, GitHub) with copy-to-clipboard support.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable; mailto CTA remains directly usable.
    }
  };

  return (
    <Section
      id="contact"
      spacing="default"
      surface="canvas"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="ds-bg-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent_78%)]"
      />

      {/* Section Header */}
      <Reveal className="relative">
        <SectionHeader
          eyebrow={CONTACT_INTRO.eyebrow}
          heading={CONTACT_INTRO.heading}
          description={CONTACT_INTRO.supportingText}
        />
      </Reveal>

      {/* Main Contact Grid */}
      <div className="relative mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Area — Prominent Direct Invitation Panel */}
        <Reveal delayMs={60} className="lg:col-span-7">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel border border-border-default bg-surface p-6 shadow-card sm:p-8 lg:p-10">
            {/* Signature top gradient rule */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 [background-image:var(--gradient-progress)]"
            />

            {/* Zero-blur radial decorative washes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -right-14 size-56 rounded-full opacity-75 [background:radial-gradient(circle,var(--color-accent-primary-soft)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-10 size-48 rounded-full opacity-75 [background:radial-gradient(circle,var(--color-accent-mint-soft)_0%,transparent_70%)]"
            />

            <div className="relative pt-1">
              <Badge variant="mint" size="sm">
                Direct Contact
              </Badge>

              <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[1.75rem]">
                Let’s talk about software quality, test strategy, and delivery.
              </h3>

              <p className="mt-3 max-w-[52ch] text-sm leading-[1.7] text-slate-muted sm:text-[0.96875rem]">
                The fastest way to reach me is directly by email or LinkedIn.
                Share your role details, team context, or QA initiative and I’ll
                respond promptly.
              </p>
            </div>

            <div className="relative mt-8 space-y-4">
              <div className="flex flex-col items-stretch gap-3 xs:flex-row xs:flex-wrap xs:items-center">
                <ButtonLink
                  href={CONTACT_DETAILS.emailHref}
                  variant="primary"
                  size="lg"
                  leftIcon={<Send className="size-4" aria-hidden="true" />}
                  className="xs:w-auto"
                >
                  Send an Email
                </ButtonLink>

                <ButtonLink
                  href={CONTACT_DETAILS.linkedinUrl}
                  external
                  variant="outline"
                  size="lg"
                  rightIcon={
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  }
                  className="xs:w-auto"
                >
                  Connect on LinkedIn
                </ButtonLink>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${CONTACT_DETAILS.email}`}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-border-default bg-surface-subtle/80 px-3.5 py-1.5 text-xs font-medium text-navy transition-colors duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid"
                >
                  {copied ? (
                    <>
                      <Check
                        className="size-3.5 text-mint-ink"
                        aria-hidden="true"
                      />
                      <span>Copied {CONTACT_DETAILS.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="size-3.5 text-slate-muted"
                        aria-hidden="true"
                      />
                      <span>Copy email: {CONTACT_DETAILS.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Area — Verified Channel Cards */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          {CONTACT_CHANNELS.map((channel, index) => {
            const Icon = CHANNEL_ICONS[channel.id];
            const styles = CHANNEL_STYLES[channel.accent];

            return (
              <Reveal key={channel.id} delayMs={Math.min(90 + index * 70, 240)}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  aria-label={`${channel.type}: ${channel.label} — ${channel.actionLabel}`}
                  className={cn(
                    "group relative flex items-center justify-between gap-4 overflow-hidden rounded-panel border border-border-default bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-vivid",
                    styles.cardHover,
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-4 bottom-4 left-0 w-1 rounded-r-full opacity-75 transition-opacity group-hover:opacity-100",
                      styles.indicator,
                    )}
                  />

                  <div className="flex min-w-0 items-center gap-3.5 pl-2">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                        styles.iconBox,
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-[0.07em] text-slate-muted uppercase">
                        {channel.type}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-navy sm:text-[0.9375rem]">
                        {channel.label}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-subtle/80 text-slate-muted transition-[border-color,background-color,color] duration-150 group-hover:border-violet-vivid/45 group-hover:bg-violet-soft/65 group-hover:text-violet-ink"
                  >
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
