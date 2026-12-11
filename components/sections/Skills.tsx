import { Users } from "lucide-react";
import { SkillCategory } from "@/components/skills/SkillCategory";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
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
      className="border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <div className="max-w-2xl">
          <Text variant="eyebrow" className="mb-2.5">
            {SKILLS_INTRO.eyebrow}
          </Text>
          <Heading as="h2" size="h1" className="mb-3.5">
            {SKILLS_INTRO.heading}
          </Heading>
          <Text variant="lead">{SKILLS_INTRO.supportingText}</Text>
        </div>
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
        <div className="mt-8 rounded-panel border border-border-default bg-surface-subtle/60 px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Users
                className="size-4 shrink-0 text-violet"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                Core Engineering Strengths
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((trait) => (
                <span
                  key={trait}
                  className="inline-flex rounded-full border border-border-default bg-surface px-3 py-1 text-xs font-medium text-navy"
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
