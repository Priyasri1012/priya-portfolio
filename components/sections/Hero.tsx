import { ArrowRight, ArrowUpRight, Award, ShieldCheck, Terminal } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { HERO_PROFILE } from "@/lib/portfolio-data";
import { HeroVisual } from "./HeroVisual";

const HIGHLIGHT_ICONS = [ShieldCheck, Terminal, Award] as const;

/**
 * Home / Hero section introducing Priya Srinivasan, her verified QA Engineer & SDET
 * experience, primary CTAs, and interactive quality-engineering visual composition.
 */
export function Hero() {
  return (
    <Section
      id="home"
      spacing="none"
      surface="canvas"
      className="relative overflow-hidden py-12 sm:py-16 lg:py-22"
    >
      {/* Subtle ambient background accents (strictly clipped by overflow-hidden) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 size-[26rem] rounded-full bg-violet-soft/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 size-[22rem] rounded-full bg-mint-soft/75 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
        {/* Left Column — Content */}
        <div className="min-w-0">
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-violet/20 bg-violet-soft/70 px-3.5 py-1.5">
            <span
              className="animate-status-pulse size-2 rounded-full bg-violet"
              aria-hidden="true"
            />
            <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-violet-hover uppercase sm:text-xs">
              {HERO_PROFILE.eyebrow}
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-6 text-[2.375rem] leading-[1.06] font-bold tracking-[-0.035em] text-navy sm:text-5xl lg:text-[3.375rem] xl:text-[3.75rem]">
            {HERO_PROFILE.firstName}{" "}
            <span className="relative inline-block text-violet">
              {HERO_PROFILE.lastName}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-coral"
              >
                <path
                  d="M2 8.5C58 2.5 148 2 218 7.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <div className="animate-fade-up-delay-1 mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-lg font-semibold tracking-[-0.015em] text-navy sm:text-xl">
              {HERO_PROFILE.title}
            </p>
            <span
              className="hidden text-border-strong sm:inline"
              aria-hidden="true"
            >
              ·
            </span>
            <p className="text-sm font-medium text-slate-muted sm:text-base">
              {HERO_PROFILE.subtitleRole}
            </p>
          </div>

          <p className="animate-fade-up-delay-2 mt-5 max-w-[54ch] text-base leading-[1.7] text-slate-muted sm:text-[1.0625rem]">
            {HERO_PROFILE.introduction}
          </p>

          {/* CTA Actions */}
          <div className="animate-fade-up-delay-3 mt-8 flex flex-col items-stretch gap-3 xs:flex-row xs:flex-wrap xs:items-center">
            <ButtonLink
              href={HERO_PROFILE.primaryCta.href}
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              className="xs:w-auto"
            >
              {HERO_PROFILE.primaryCta.label}
            </ButtonLink>

            <ButtonLink
              href={HERO_PROFILE.secondaryCta.href}
              variant="outline"
              size="lg"
              rightIcon={<ArrowUpRight className="size-4" aria-hidden="true" />}
              className="xs:w-auto"
            >
              {HERO_PROFILE.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Resume-backed supporting expertise strip */}
          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-border-subtle pt-6">
            {HERO_PROFILE.highlights.map((label, index) => {
              const Icon = HIGHLIGHT_ICONS[index] ?? ShieldCheck;
              return (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 text-xs font-medium text-navy/85 sm:text-[0.8125rem]"
                >
                  <Icon
                    className="size-4 shrink-0 text-violet"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column — Creative Quality Engineering Composition */}
        <div className="animate-fade-up-delay-2 min-w-0">
          <HeroVisual />
        </div>
      </div>
    </Section>
  );
}
