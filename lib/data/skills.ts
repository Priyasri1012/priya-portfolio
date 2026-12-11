export interface SkillCategoryGroup {
  id:
    | "automation"
    | "manual"
    | "test-design"
    | "api-data"
    | "cicd"
    | "genai";
  title: string;
  subtitle: string;
  accent: "violet" | "mint" | "coral" | "navy";
  skills: readonly string[];
}

export const SKILLS_INTRO = {
  eyebrow: "TECHNICAL EXPERTISE",
  heading: "Skills & Technologies",
  supportingText:
    "Testing methodologies, automation frameworks, API tooling, CI/CD integrations, and Generative AI evaluation practices grounded in hands-on delivery.",
} as const;

export const SKILL_CATEGORIES: readonly SkillCategoryGroup[] = [
  {
    id: "automation",
    title: "Automation Testing & Languages",
    subtitle: "UI frameworks, design patterns, and cross-browser execution",
    accent: "violet",
    skills: [
      "Playwright",
      "TypeScript",
      "Selenium WebDriver",
      "Java",
      "Page Object Model (POM)",
      "Test Automation Framework Development",
      "Cross-Browser Automation",
      "Cucumber",
      "TestNG",
      "LambdaTest",
    ],
  },
  {
    id: "manual",
    title: "Manual & Functional Testing",
    subtitle: "End-to-end release validation across web and mobile surfaces",
    accent: "mint",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Sanity Testing",
      "End-to-End Testing",
      "Exploratory Testing",
      "Integration Testing",
      "Mobile Testing",
      "Compatibility Testing",
      "Release Testing",
    ],
  },
  {
    id: "test-design",
    title: "Test Design & Defect Management",
    subtitle: "Structured coverage planning, triage, and tracking tools",
    accent: "coral",
    skills: [
      "Requirement Analysis",
      "Test Planning",
      "Test Strategy",
      "Test Scenario Design",
      "Test Case Preparation",
      "Test Data Management",
      "Test Execution",
      "Defect Lifecycle Management",
      "Root Cause Analysis",
      "Defect Reporting",
      "Defect Tracking",
      "Defect Triage",
      "Test Result Documentation",
      "JIRA",
      "TestRail",
      "Tuskr",
      "Zenhub",
    ],
  },
  {
    id: "api-data",
    title: "API, Data & GIS Validation",
    subtitle: "Contract consistency, backend queries, and geospatial analytics",
    accent: "violet",
    skills: [
      "REST APIs",
      "Microservices Testing",
      "Swagger",
      "Postman",
      "JSON",
      "SQL",
      "ArcGIS",
      "QGIS",
      "Excel",
    ],
  },
  {
    id: "cicd",
    title: "CI/CD, Version Control & Methodologies",
    subtitle: "Pipeline automation and Agile delivery lifecycles",
    accent: "navy",
    skills: [
      "Jenkins",
      "GitHub Actions",
      "CI/CD Pipeline Integration",
      "Git",
      "Maven Integration",
      "Automated Test Execution",
      "Agile (Scrum)",
      "SDLC",
      "STLC",
    ],
  },
  {
    id: "genai",
    title: "AI & GenAI Testing",
    subtitle: "LLM evaluation, prompt testing, and AI-assisted workflows",
    accent: "mint",
    skills: [
      "Generative AI Fundamentals",
      "Large Language Models (LLMs)",
      "GenAI Testing Fundamentals",
      "Prompt Engineering",
      "AI Response Validation",
      "Hallucination Detection",
      "Output Quality Evaluation",
      "Bias Detection",
      "LLM Behaviour & Nondeterministic Outputs",
      "RAG Fundamentals",
      "ChatGPT",
      "Claude",
      "Claude Code",
      "GitHub Copilot",
    ],
  },
] as const;

export const SOFT_SKILLS: readonly string[] = [
  "Analytical Thinking",
  "Collaboration",
  "Problem-Solving",
  "Attention to Detail",
  "Effective Communication",
] as const;
