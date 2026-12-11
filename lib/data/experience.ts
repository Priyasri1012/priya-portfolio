export interface CareerHighlightMetric {
  value: string;
  label: string;
  context: string;
  accent: "violet" | "coral" | "mint";
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  dates: string;
  duration: string;
  location: string;
  employmentType?: string;
  isCurrent?: boolean;
  responsibilities: readonly string[];
  measurableOutcome?: {
    metric: string;
    description: string;
  };
  techStack: readonly string[];
}

export const EXPERIENCE_INTRO = {
  eyebrow: "CAREER JOURNEY",
  heading: "Professional Experience",
  supportingText:
    "Over five years of progressive QA and SDET experience across Fintech, SaaS, and GIS platforms—combining structured manual testing, API validation, and UI automation.",
} as const;

/**
 * Verified measurable outcomes from the resume's Key Achievements section.
 */
export const CAREER_ACHIEVEMENT_HIGHLIGHTS: readonly CareerHighlightMetric[] = [
  {
    value: "35%",
    label: "Better Functional Coverage",
    context: "Expanded and maintained manual regression coverage across releases.",
    accent: "violet",
  },
  {
    value: "10%",
    label: "Faster Release Cycles",
    context: "Improved release stability through structured regression execution.",
    accent: "mint",
  },
  {
    value: "25%",
    label: "Critical Issues Prevented",
    context:
      "Prevented production defects through detailed testing and close developer collaboration.",
    accent: "coral",
  },
] as const;

export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: "recordsure",
    company: "Recordsure",
    role: "Software Test Engineer",
    dates: "Oct 2025 – Present",
    duration: "Current · Ongoing",
    location: "UK",
    employmentType: "Contract role",
    isCurrent: true,
    responsibilities: [
      "Owned end-to-end manual testing activities, including requirement analysis, test scenario identification, test case design, execution, and defect lifecycle management across Audio Capture and Unity Viewer modules.",
      "Executed functional, regression, exploratory, and integration testing for new features, validating end-to-end workflows and ensuring application quality.",
      "Conducted API and microservices testing using Swagger, validated API responses and integrations, and collaborated with developers to resolve defects.",
      "Supported release validation by documenting test results and communicating identified quality risks.",
    ],
    techStack: ["TestRail", "JIRA", "Swagger", "Postman", "ChatGPT"],
  },
  {
    id: "chargebee",
    company: "Chargebee (formerly Inai Technologies)",
    role: "SDET",
    dates: "Feb 2025 – Sep 2025",
    duration: "8 mos",
    location: "Chennai",
    responsibilities: [
      "Automated Login sanity testing and Filter Panel workflows in the Reveal Dashboard using Selenium WebDriver, Java, and the Page Object Model (POM) design pattern, improving UI test reliability and data integrity.",
      "Migrated automation test cases from the Inai repository to Chargebee’s codebase with updated CI/CD configuration.",
      "Owned functional and regression testing activities for product releases, coordinated defect resolution with developers, and communicated testing status to stakeholders.",
      "Collaborated with cross-functional teams to troubleshoot and eliminate performance bottlenecks.",
    ],
    techStack: [
      "Selenium",
      "Java",
      "Postman",
      "Jenkins",
      "LambdaTest",
      "JIRA",
      "Tuskr",
    ],
  },
  {
    id: "inai-technologies",
    company: "Inai Technologies",
    role: "QA Engineer",
    dates: "Feb 2023 – Feb 2025",
    duration: "2 yrs",
    location: "Chennai",
    responsibilities: [
      "Led end-to-end quality assurance activities for Orchestrate, a fintech dashboard product, independently managing functional testing, regression testing, exploratory testing, and production issue validation.",
      "Analysed business requirements, identified testing risks, and prepared comprehensive test scenarios and test cases to ensure adequate functional coverage.",
      "Executed smoke, sanity, and regression testing for application releases, identified defects, and validated fixes to maintain product quality.",
      "Analysed daily automation regression results to ensure stability and reduce release risks.",
      "Conducted API testing and validation using Postman, reproduced customer-reported issues, and collaborated with developers to investigate defects and ensure timely resolution.",
    ],
    techStack: [
      "Manual Testing",
      "Functional Testing",
      "Postman",
      "JIRA",
      "API Testing",
      "Selenium",
      "SQL",
    ],
  },
  {
    id: "qapita-fintech",
    company: "Qapita Fintech",
    role: "QA Engineer",
    dates: "Nov 2022 – Jan 2023",
    duration: "3 mos",
    location: "Hyderabad",
    responsibilities: [
      "Validated equity management platform features, including cap tables and stock options, based on business requirements.",
      "Enhanced data reliability by strengthening API validation and consistency.",
    ],
    techStack: ["Postman", "Swagger", "REST APIs", "Zenhub"],
  },
  {
    id: "redleaf-technologies",
    company: "Redleaf Technologies",
    role: "Graduate Engineering Trainee",
    dates: "Aug 2021 – Oct 2022",
    duration: "1 yr 3 mos",
    location: "Coimbatore",
    responsibilities: [
      "Verified functionality of GIS-based web applications, resulting in a 25% improvement in system usability.",
      "Conducted SQL-based data validation to support reliable and accurate geospatial analytics.",
    ],
    measurableOutcome: {
      metric: "25%",
      description:
        "Improvement in system usability through functional verification of GIS-based web applications.",
    },
    techStack: ["ArcGIS", "QGIS", "Excel", "JIRA"],
  },
] as const;
