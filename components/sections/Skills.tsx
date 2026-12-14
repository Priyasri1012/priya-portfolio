import { Users } from "lucide-react";
import { SkillCategory } from "@/components/skills/SkillCategory";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  SKILL_CATEGORIES,
  SKILLS_INTRO,
  SOFT_SKILLS,
} from "@/lib/data/skills";

/**
 * Skills & Technologies section organizing Priya Srinivasan's resume-backed
 * QA, automation, API, CI/CD, and GenAI testing competencies.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      spacing="default"
      surface="canvas"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <SectionHeader
          eyebrow={SKILLS_INTRO.eyebrow}
          heading={SKILLS_INTRO.heading}
          description={SKILLS_INTRO.supportingText}
        />
      </Reveal>

      {/* Multi-Column Skill Categories */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, index) => (
          <SkillCategory
            key={category.id}
            category={category}
            index={index}
          />
        ))}
      </div>

      {/* Professional Soft Skills Strip */}
      <Reveal delayMs={120}>
        <div className="mt-8 rounded-panel border border-border-default bg-surface-subtle/80 px-5 py-4 shadow-xs sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-indigo-soft text-violet-ink">
                <Users className="size-4 shrink-0" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold tracking-[0.09em] text-navy uppercase">
                Core Engineering Strengths
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((trait) => (
                <span
                  key={trait}
                  className="inline-flex rounded-full border border-border-default bg-surface px-3.5 py-1 text-xs font-medium text-navy shadow-2xs transition-colors duration-150 hover:border-violet-vivid/45 hover:bg-violet-soft/55"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
