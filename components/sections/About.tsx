import { Award, Braces, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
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
    topRule: string;
  }
> = {
  violet: {
    iconBox: "bg-violet-soft text-violet",
    topRule: "group-hover:border-t-violet",
  },
  mint: {
    iconBox: "bg-mint-soft text-navy",
    topRule: "group-hover:border-t-mint-hover",
  },
  coral: {
    iconBox: "bg-coral-soft text-navy",
    topRule: "group-hover:border-t-coral",
  },
  navy: {
    iconBox: "bg-surface-muted text-navy",
    topRule: "group-hover:border-t-navy",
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
      className="border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <div className="max-w-2xl">
          <Text variant="eyebrow" className="mb-2.5">
            {ABOUT_CONTENT.eyebrow}
          </Text>
          <Heading as="h2" size="h1" className="mb-3.5">
            {ABOUT_CONTENT.heading}
          </Heading>
          <Text variant="lead">{ABOUT_CONTENT.supportingText}</Text>
        </div>
      </Reveal>

      {/* Main Complementary Layout: Summary (Left) + Experience Highlight (Right) */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Area — Structured Professional Summary */}
        <Reveal delayMs={60} className="lg:col-span-7">
          <div className="space-y-5 text-base leading-[1.75] text-navy/90 sm:text-[1.03125rem]">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 24)}
                className={cn(
                  index === 0 &&
                    "border-l-2 border-violet/45 pl-4 font-medium text-navy sm:pl-5",
                )}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {/* Right Area — Distinctive Experience Highlight */}
        <Reveal delayMs={130} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-panel border border-border-default bg-surface p-6 shadow-card sm:p-8">
            {/* Subtle decorative geometric shapes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-violet-soft/75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-14 -right-6 size-20 rounded-full bg-mint-soft/85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-10 bottom-4 size-3 rounded-full bg-coral/70"
            />

            <div className="relative">
              <span className="ds-eyebrow block">Verified Track Record</span>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-[-0.04em] text-navy sm:text-6xl">
                  5<span className="text-violet">+</span>
                </span>
                <span className="text-2xl font-semibold tracking-[-0.02em] text-navy sm:text-3xl">
                  Years
                </span>
              </div>

              <p className="mt-2 text-base font-semibold text-navy">
                {ABOUT_CONTENT.experienceHighlight.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-muted">
                {ABOUT_CONTENT.experienceHighlight.context}
              </p>

              <div className="my-6 border-t border-border-subtle" />

              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.08em] text-slate-muted uppercase">
                  Credentials
                </p>
                {ABOUT_CONTENT.experienceHighlight.certifications.map(
                  (credential) => (
                    <div
                      key={credential}
                      className="flex items-start gap-2.5 rounded-xl bg-canvas px-3 py-2.5 text-xs font-medium text-navy sm:text-[0.8125rem]"
                    >
                      <Award
                        className="mt-0.5 size-4 shrink-0 text-violet"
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

      {/* Professional Approach Highlights (distinct hairline-ruled architectural grid) */}
      <Reveal delayMs={160}>
        <div className="mt-14 pt-2 sm:mt-16">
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

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              const styles = PILLAR_STYLES[pillar.accent];

              return (
                <article
                  key={pillar.id}
                  className={cn(
                    "group border-t-2 border-t-border-default pt-5 transition-colors duration-200",
                    styles.topRule,
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5",
                        styles.iconBox,
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-slate-muted">
                          {pillar.number}
                        </span>
                        <h4 className="text-base font-semibold tracking-[-0.015em] text-navy sm:text-[1.0625rem]">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-muted sm:text-[0.9375rem]">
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
