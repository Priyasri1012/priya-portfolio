import { CertificationCard } from "@/components/education/CertificationCard";
import { EducationCard } from "@/components/education/EducationCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  CERTIFICATIONS,
  EDUCATION_INTRO,
  EDUCATION_RECORD,
} from "@/lib/data/education";

/**
 * Education & Certifications section showcasing Priya Srinivasan's B.E. degree
 * and verified ISTQB® certifications.
 */
export function Education() {
  return (
    <Section
      id="education"
      spacing="default"
      surface="subtle"
      className="relative overflow-hidden border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <SectionHeader
          eyebrow={EDUCATION_INTRO.eyebrow}
          heading={EDUCATION_INTRO.heading}
          description={EDUCATION_INTRO.supportingText}
        />
      </Reveal>

      {/* Connected Two-Area Layout: Academic Degree (Left) + Certifications (Right) */}
      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <EducationCard education={EDUCATION_RECORD} />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7">
          {CERTIFICATIONS.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              certification={cert}
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
