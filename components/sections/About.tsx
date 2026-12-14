import { Award, Braces, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";
import { ABOUT_CONTENT, type ApproachPillar } from "@/lib/portfolio-data";

const PILLAR_ICONS: Record<ApproachPillar["id"], typeof ShieldCheck> = {
  quality: ShieldCheck,
  automation: Code2,
  api: Braces,
  continuous: Sparkles,
};

const PILLAR_STYLES: Record<
  ApproachPillar["accent"],
  {
    iconBox: string;
    topStrip: string;
    hoverBorder: string;
  }
> = {
  violet: {
    iconBox: "bg-violet-soft text-violet-ink border border-violet-vivid/30",
    topStrip: "from-violet-vivid to-indigo-brand",
    hoverBorder: "hover:border-violet-vivid/45",
  },
  mint: {
    iconBox: "bg-mint-soft text-mint-ink border border-mint/40",
    topStrip: "from-mint to-violet-vivid/60",
    hoverBorder: "hover:border-mint/60",
  },
  coral: {
    iconBox: "bg-coral-soft text-coral-ink border border-coral/35",
    topStrip: "from-coral to-amber",
    hoverBorder: "hover:border-coral/50",
  },
  navy: {
    iconBox: "bg-amber-soft text-amber-ink border border-amber/35",
    topStrip: "from-indigo-brand to-mint",
    hoverBorder: "hover:border-amber/55",
  },
};

/**
 * About section detailing Priya Srinivasan's QA Engineer / SDET background,
 * 5+ years of verified experience, ISTQB credentials, and testing approach.
 */
export function About() {
  return (
    <Section
      id="about"
      spacing="default"
      surface="subtle"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Subtle radial ambient wash (zero CSS blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 size-[24rem] rounded-full opacity-55 [background:radial-gradient(circle,var(--color-accent-primary-soft)_0%,transparent_70%)]"
      />

      {/* Section Header */}
      <Reveal>
        <SectionHeader
          eyebrow={ABOUT_CONTENT.eyebrow}
          heading={ABOUT_CONTENT.heading}
          description={ABOUT_CONTENT.supportingText}
        />
      </Reveal>

      {/* Main Complementary Layout: Editorial Summary Card (Left) + Experience Signature Card (Right) */}
      <div className="relative mt-10 grid grid-cols-1 items-stretch gap-7 lg:mt-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Area — Structured Professional Summary */}
        <Reveal delayMs={60} className="flex lg:col-span-7">
          <div className="flex w-full flex-col justify-between rounded-panel border border-border-subtle bg-surface p-6 shadow-soft sm:p-8">
            <div className="space-y-5 text-base leading-[1.76] text-navy/90 sm:text-[1.03125rem]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={cn(
                    index === 0
                      ? "rounded-r-xl border-l-3 border-violet-vivid bg-violet-soft/35 py-2.5 pr-4 pl-4 font-medium text-navy sm:pl-5"
                      : "text-slate-muted",
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right Area — Distinctive Experience Highlight */}
        <Reveal delayMs={130} className="flex lg:col-span-5">
          <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-panel border border-border-default bg-surface p-6 shadow-card sm:p-8">
            {/* Top gradient rule */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 [background-image:var(--gradient-progress)]"
            />

            {/* Subtle decorative geometric shapes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-violet-soft/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 -right-6 size-24 rounded-full bg-mint-soft/80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-10 bottom-4 size-3.5 rounded-full bg-amber/75"
            />

            <div className="relative">
              <span className="ds-eyebrow block">Verified Track Record</span>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="ds-gradient-text text-5xl font-bold tracking-[-0.04em] sm:text-6xl">
                  5+
                </span>
                <span className="text-2xl font-semibold tracking-[-0.02em] text-navy sm:text-3xl">
                  Years
                </span>
              </div>

              <p className="mt-2.5 text-base font-semibold text-navy">
                {ABOUT_CONTENT.experienceHighlight.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-muted">
                {ABOUT_CONTENT.experienceHighlight.context}
              </p>

              <div className="my-6 border-t border-border-subtle" />

              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.09em] text-slate-muted uppercase">
                  Credentials
                </p>
                {ABOUT_CONTENT.experienceHighlight.certifications.map(
                  (credential) => (
                    <div
                      key={credential}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-subtle/75 px-3.5 py-2.5 text-xs font-medium text-navy transition-colors duration-200 hover:border-violet-vivid/40 sm:text-[0.8125rem]"
                    >
                      <Award
                        className="mt-0.5 size-4 shrink-0 text-violet-ink"
                        aria-hidden="true"
                      />
                      <span>{credential}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Professional Approach Highlights */}
      <Reveal delayMs={160}>
        <div className="relative mt-14 pt-2 sm:mt-16">
          <div className="mb-7 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Text variant="eyebrow" className="mb-1.5">
                Professional Approach
              </Text>
              <Heading as="h3" size="h2">
                How I engineer software quality
              </Heading>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              const styles = PILLAR_STYLES[pillar.accent];

              return (
                <article
                  key={pillar.id}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card sm:p-6",
                    styles.hoverBorder,
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r opacity-75 transition-opacity duration-200 group-hover:opacity-100",
                      styles.topStrip,
                    )}
                  />

                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105",
                        styles.iconBox,
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-md bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-muted">
                          {pillar.number}
                        </span>
                        <h4 className="text-base font-semibold tracking-[-0.015em] text-navy sm:text-[1.0625rem]">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-muted sm:text-[0.9375rem]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
