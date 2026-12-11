import { CertificationCard } from "@/components/education/CertificationCard";
import { EducationCard } from "@/components/education/EducationCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Heading, Text } from "@/components/ui/Typography";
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
      className="border-t border-border-subtle/80"
    >
      {/* Section Header */}
      <Reveal>
        <div className="max-w-2xl">
          <Text variant="eyebrow" className="mb-2.5">
            {EDUCATION_INTRO.eyebrow}
          </Text>
          <Heading as="h2" size="h1" className="mb-3.5">
            {EDUCATION_INTRO.heading}
          </Heading>
          <Text variant="lead">{EDUCATION_INTRO.supportingText}</Text>
        </div>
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
