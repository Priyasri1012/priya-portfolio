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
    border: string;
    value: string;
    dot: string;
  }
> = {
  violet: {
    border: "border-t-violet",
    value: "text-violet-ink",
    dot: "bg-violet",
  },
  mint: {
    border: "border-t-mint",
    value: "text-mint-ink",
    dot: "bg-mint",
  },
  coral: {
    border: "border-t-coral",
    value: "text-coral-ink",
    dot: "bg-coral",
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
      className="border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <SectionHeader
          eyebrow={EXPERIENCE_INTRO.eyebrow}
          heading={EXPERIENCE_INTRO.heading}
          description={EXPERIENCE_INTRO.supportingText}
        />
      </Reveal>

      {/* Verified Cross-Role Key Achievements Strip */}
      <Reveal delayMs={70}>
        <div className="mt-10 rounded-panel border border-border-default bg-surface-subtle/70 p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles
              className="size-4 shrink-0 text-violet"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold tracking-[0.08em] text-navy uppercase">
              Verified Quality Impact
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {CAREER_ACHIEVEMENT_HIGHLIGHTS.map((item) => {
              const styles = ACHIEVEMENT_ACCENT_CLASSES[item.accent];
              return (
                <div
                  key={item.label}
                  className={cn(
                    "rounded-2xl border border-border-subtle border-t-3 bg-surface p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft sm:p-5",
                    styles.border,
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-3xl font-bold tracking-[-0.03em] sm:text-4xl",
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
                  <p className="mt-1.5 text-sm font-semibold text-navy sm:text-[0.9375rem]">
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
      <div className="mt-10 space-y-8 sm:mt-12">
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
