import { Sparkles } from "lucide-react";
import { ExperienceItem } from "@/components/experience/ExperienceItem";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import {
  CAREER_ACHIEVEMENT_HIGHLIGHTS,
  EXPERIENCE_ENTRIES,
  EXPERIENCE_INTRO,
  type CareerHighlightMetric,
} from "@/lib/data/experience";

const ACHIEVEMENT_ACCENT_CLASSES: Record<
  CareerHighlightMetric["accent"],
  {
    strip: string;
    value: string;
    dot: string;
    borderHover: string;
  }
> = {
  violet: {
    strip: "from-violet-vivid to-indigo-brand",
    value: "text-violet-ink",
    dot: "bg-violet-vivid",
    borderHover: "hover:border-violet-vivid/45",
  },
  mint: {
    strip: "from-mint to-violet-vivid/65",
    value: "text-mint-ink",
    dot: "bg-mint",
    borderHover: "hover:border-mint/60",
  },
  coral: {
    strip: "from-coral to-amber",
    value: "text-coral-ink",
    dot: "bg-coral",
    borderHover: "hover:border-coral/50",
  },
};

/**
 * Experience section presenting Priya Srinivasan's chronological QA/SDET
 * career timeline and verified cross-role achievements from the resume.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      spacing="default"
      surface="canvas"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Subtle engineering grid wash */}
      <div
        aria-hidden="true"
        className="ds-bg-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black,transparent_75%)]"
      />

      {/* Section Header */}
      <Reveal className="relative">
        <SectionHeader
          eyebrow={EXPERIENCE_INTRO.eyebrow}
          heading={EXPERIENCE_INTRO.heading}
          description={EXPERIENCE_INTRO.supportingText}
        />
      </Reveal>

      {/* Verified Cross-Role Key Achievements Strip */}
      <Reveal delayMs={70} className="relative">
        <div className="mt-10 rounded-panel border border-border-default bg-surface-subtle/80 p-5 shadow-xs sm:p-7">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-lg bg-violet-soft text-violet-ink">
              <Sparkles className="size-4 shrink-0" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold tracking-[0.09em] text-navy uppercase">
              Verified Quality Impact
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {CAREER_ACHIEVEMENT_HIGHLIGHTS.map((item) => {
              const styles = ACHIEVEMENT_ACCENT_CLASSES[item.accent];
              return (
                <div
                  key={item.label}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-6",
                    styles.borderHover,
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
                      styles.strip,
                    )}
                  />
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span
                      className={cn(
                        "text-3xl font-bold tracking-[-0.035em] sm:text-4xl",
                        styles.value,
                      )}
                    >
                      {item.value}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn("size-2.5 rounded-full", styles.dot)}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-navy sm:text-[0.9375rem]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted sm:text-[0.8125rem]">
                    {item.context}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Chronological Career Timeline */}
      <div className="relative mt-11 space-y-8 sm:mt-13">
        {EXPERIENCE_ENTRIES.map((entry, index) => (
          <ExperienceItem
            key={entry.id}
            entry={entry}
            index={index}
            isLast={index === EXPERIENCE_ENTRIES.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
