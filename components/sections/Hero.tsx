import { ArrowRight, ArrowUpRight, Award, ShieldCheck, Terminal } from "lucide-react";
import { HeroResumeActions } from "@/components/resume/HeroResumeActions";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { HERO_PROFILE } from "@/lib/portfolio-data";
import { HeroVisual } from "./HeroVisual";

const HIGHLIGHT_STYLES = [
  { Icon: ShieldCheck, badgeClass: "bg-mint-soft text-mint-ink border-mint/35" },
  { Icon: Terminal, badgeClass: "bg-violet-soft text-violet-ink border-violet-vivid/30" },
  { Icon: Award, badgeClass: "bg-amber-soft text-amber-ink border-amber/35" },
] as const;

/**
 * Home / Hero section introducing Priya Srinivasan, her professional identity,
 * primary CTAs, resume preview/download actions, and interactive workflow composition.
 */
export function Hero() {
  return (
    <Section
      id="home"
      spacing="none"
      surface="canvas"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:py-24"
    >
      {/* Architectural grid backdrop & zero-blur radial ambient glows */}
      <div
        aria-hidden="true"
        className="ds-bg-grid pointer-events-none absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_78%_70%_at_65%_30%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-[32rem] rounded-full opacity-75 [background:radial-gradient(circle,var(--color-accent-primary-soft)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 size-[28rem] rounded-full opacity-75 [background:radial-gradient(circle,var(--color-accent-mint-soft)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/3 size-[20rem] rounded-full opacity-45 [background:radial-gradient(circle,var(--color-accent-secondary-soft)_0%,transparent_70%)]"
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 xl:gap-16">
        {/* Left Column — Content */}
        <div className="min-w-0">
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-violet-vivid/30 bg-surface px-3.5 py-1.5 shadow-xs">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="animate-status-pulse absolute inline-flex size-full rounded-full bg-mint" />
              <span className="relative inline-flex size-2.5 rounded-full bg-violet-vivid" />
            </span>
            <span className="text-[0.6875rem] font-semibold tracking-[0.12em] text-violet-ink uppercase sm:text-xs">
              {HERO_PROFILE.eyebrow}
            </span>
          </div>

          <h1 className="mt-6 text-[2.45rem] leading-[1.05] font-bold tracking-[-0.038em] text-navy sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem]">
            {HERO_PROFILE.firstName}{" "}
            <span className="ds-gradient-text">{HERO_PROFILE.lastName}</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="text-lg font-semibold tracking-[-0.015em] text-navy sm:text-xl">
              {HERO_PROFILE.title}
            </p>
            <span
              className="hidden h-4 w-px bg-border-strong sm:inline-block"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-muted sm:text-base">
              {HERO_PROFILE.subtitleRole}
            </p>
          </div>

          <p className="mt-5 max-w-[54ch] text-base leading-[1.72] text-slate-muted sm:text-[1.0625rem]">
            {HERO_PROFILE.introduction}
          </p>

          {/* Primary CTA Actions */}
          <div className="animate-fade-up-delay-3 mt-8 flex flex-col items-stretch gap-3 xs:flex-row xs:flex-wrap xs:items-center">
            <ButtonLink
              href={HERO_PROFILE.primaryCta.href}
              variant="primary"
              size="lg"
              rightIcon={
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              }
              className="xs:w-auto"
            >
              {HERO_PROFILE.primaryCta.label}
            </ButtonLink>

            <ButtonLink
              href={HERO_PROFILE.secondaryCta.href}
              variant="outline"
              size="lg"
              rightIcon={
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              }
              className="xs:w-auto"
            >
              {HERO_PROFILE.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Resume Preview & Download Actions */}
          <HeroResumeActions />

          {/* Resume-backed supporting expertise strip */}
          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-2.5 border-t border-border-subtle/85 pt-6">
            {HERO_PROFILE.highlights.map((label, index) => {
              const style = HIGHLIGHT_STYLES[index] ?? HIGHLIGHT_STYLES[0];
              const Icon = style.Icon;
              return (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/90 px-3 py-1.5 text-xs font-medium text-navy shadow-xs sm:text-[0.8125rem]"
                >
                  <span
                    className={cn(
                      "inline-flex size-5 items-center justify-center rounded-full border",
                      style.badgeClass,
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="size-3" />
                  </span>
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
