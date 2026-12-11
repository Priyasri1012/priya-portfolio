export interface EducationRecord {
  id: string;
  qualification: string;
  specialization: string;
  institution: string;
  duration: string;
  score: string;
}

export interface CertificationRecord {
  id: string;
  name: string;
  shortCode: string;
  issuer: string;
  credentialId: string;
  focusSummary: string;
  accent: "violet" | "mint";
}

export const EDUCATION_INTRO = {
  eyebrow: "ACADEMIC BACKGROUND",
  heading: "Education & Certifications",
  supportingText:
    "Engineering foundation in Geoinformatics paired with internationally recognized ISTQB® quality assurance and Generative AI testing credentials.",
} as const;

export const EDUCATION_RECORD: EducationRecord = {
  id: "ceg-geoinformatics",
  qualification: "Bachelor of Engineering (B.E.)",
  specialization: "Geoinformatics",
  institution: "College of Engineering, Guindy, Chennai",
  duration: "Aug 2017 – Mar 2021",
  score: "CGPA: 7.8",
};

export const CERTIFICATIONS: readonly CertificationRecord[] = [
  {
    id: "istqb-ctfl",
    name: "ISTQB® Certified Tester – Foundation Level (CTFL)",
    shortCode: "CTFL",
    issuer: "ISTQB®",
    credentialId: "ITB-CTFL-152819",
    focusSummary:
      "Core software testing principles, test design techniques, STLC management, and defect lifecycle fundamentals.",
    accent: "violet",
  },
  {
    id: "istqb-ct-genai",
    name: "ISTQB® Certified Tester – Testing with Generative AI",
    shortCode: "CT-GenAI",
    issuer: "ISTQB®",
    credentialId: "ITB-CT-GenAI-170",
    focusSummary:
      "Evaluating LLM behavior, nondeterministic outputs, prompt engineering quality, hallucination detection, and bias checks.",
    accent: "mint",
  },
] as const;
