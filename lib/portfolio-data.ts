export interface NavItem {
  id:
    | "home"
    | "about"
    | "experience"
    | "projects"
    | "skills"
    | "education"
    | "contact";
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  tags: readonly string[];
  accent: "violet" | "coral" | "mint" | "navy";
}

export const HERO_PROFILE = {
  eyebrow: "QUALITY ENGINEERING · TEST AUTOMATION",
  firstName: "Priya",
  lastName: "Srinivasan",
  fullName: "Priya Srinivasan",
  title: "Senior QA Engineer",
  subtitleRole: "SDET · Fintech & SaaS Domains",
  introduction:
    "Delivering reliable, release-ready software across Fintech and SaaS platforms with 5+ years of experience in end-to-end quality assurance, API & microservices validation, UI test automation, and ISTQB-certified GenAI testing.",
  primaryCta: {
    label: "Get in Touch",
    href: "#contact",
  },
  secondaryCta: {
    label: "Explore Experience",
    href: "#experience",
  },
  highlights: [
    "5+ Years Experience",
    "Playwright · Selenium · Postman",
    "ISTQB® CTFL & CT-GenAI",
  ],
} as const;

export const HERO_WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: "strategy",
    step: "01",
    title: "Test Strategy & Design",
    summary:
      "Requirement analysis, risk identification, test planning, and structured scenario design across SDLC and STLC.",
    tags: ["Functional", "Regression", "Exploratory"],
    accent: "violet",
  },
  {
    id: "api",
    step: "02",
    title: "API & Microservices",
    summary:
      "Validating REST APIs, JSON payloads, and service integrations before regressions reach production.",
    tags: ["Swagger", "Postman", "REST APIs"],
    accent: "coral",
  },
  {
    id: "automation",
    step: "03",
    title: "UI Test Automation",
    summary:
      "Maintainable Page Object Model suites and cross-browser sanity workflows built for release velocity.",
    tags: ["Playwright", "Selenium", "TypeScript · Java"],
    accent: "mint",
  },
  {
    id: "cicd",
    step: "04",
    title: "CI/CD & GenAI Quality",
    summary:
      "Automated pipeline execution paired with ISTQB-certified LLM response evaluation and hallucination checks.",
    tags: ["Jenkins", "GitHub Actions", "CT-GenAI"],
    accent: "navy",
  },
] as const;

export interface ApproachPillar {
  number: string;
  id: "quality" | "automation" | "api" | "continuous";
  title: string;
  description: string;
  accent: "violet" | "mint" | "coral" | "navy";
}

export const ABOUT_CONTENT = {
  eyebrow: "GET TO KNOW ME",
  heading: "About Me",
  supportingText:
    "Combining methodical test design, automated quality gates, and API validation to help product teams release with confidence.",
  paragraphs: [
    "I am a Senior QA Engineer with over five years of experience ensuring software quality across Fintech and SaaS products. Across roles spanning Software Test Engineer, SDET, and QA Engineer, I have owned end-to-end testing lifecycles—from requirement analysis and test planning to defect triage and release validation.",
    "My work blends rigorous functional, regression, smoke, sanity, and exploratory testing with hands-on API and microservices validation using Postman and Swagger. On the automation side, I build and maintain Page Object Model frameworks with Selenium WebDriver, Java, Playwright, and TypeScript, integrating automated checks into Jenkins and GitHub Actions CI/CD pipelines.",
    "Holding both ISTQB® Foundation Level (CTFL) and ISTQB® Testing with Generative AI (CT-GenAI) certifications, I bring disciplined engineering standards to both deterministic web applications and modern LLM-powered workflows—evaluating AI response quality, nondeterministic behavior, hallucinations, and bias.",
  ],
  experienceHighlight: {
    metric: "5+ Years",
    label: "Professional Experience",
    context: "Quality Assurance & SDET across Fintech and SaaS platforms",
    certifications: [
      "ISTQB® Certified Tester – Foundation Level (CTFL)",
      "ISTQB® Certified Tester – Testing with Generative AI",
    ],
  },
  pillars: [
    {
      number: "01",
      id: "quality",
      title: "Quality-First Mindset",
      description:
        "End-to-end STLC ownership across functional, regression, smoke, sanity, compatibility, and exploratory testing to surface defects early.",
      accent: "violet",
    },
    {
      number: "02",
      id: "automation",
      title: "Automation-Driven Testing",
      description:
        "Modular Page Object Model frameworks with Playwright, TypeScript, Selenium WebDriver, and Java to keep critical workflows reliable.",
      accent: "mint",
    },
    {
      number: "03",
      id: "api",
      title: "API & Integration Quality",
      description:
        "Thorough REST API and microservices validation using Swagger, Postman, and JSON payload verification across distributed services.",
      accent: "coral",
    },
    {
      number: "04",
      id: "continuous",
      title: "Continuous & GenAI Testing",
      description:
        "CI/CD test integration via Jenkins and GitHub Actions alongside ISTQB-certified evaluation of LLM outputs, hallucinations, and bias.",
      accent: "navy",
    },
  ] satisfies readonly ApproachPillar[],
} as const;
