export type ProjectFilterGroup =
  | "All"
  | "Test Automation"
  | "API & Regression"
  | "Web & Application QA";

export type ProjectVisualKind =
  | "automation"
  | "microservices"
  | "regression"
  | "api"
  | "geospatial";

export interface ProjectInitiative {
  id: string;
  name: string;
  initiativeType: "Company Testing Initiative";
  employer: string;
  timeframe: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectFilterGroup, "All">;
  shortDescription: string;
  testingObjective: string;
  testingApproach: readonly string[];
  technologies: readonly string[];
  documentedOutcome: string;
  visualKind: ProjectVisualKind;
  accent: "violet" | "coral" | "mint" | "navy";
  featured?: boolean;
}

export const PROJECTS_INTRO = {
  eyebrow: "SELECTED WORK",
  heading: "Projects & Testing Work",
  supportingText:
    "Documented company testing initiatives and automation work delivered across Fintech, SaaS, and GIS platforms—focused on UI reliability, API consistency, and release readiness.",
} as const;

export const PROJECT_FILTERS: readonly ProjectFilterGroup[] = [
  "All",
  "Test Automation",
  "API & Regression",
  "Web & Application QA",
] as const;

export const PROJECT_INITIATIVES: readonly ProjectInitiative[] = [
  {
    id: "reveal-dashboard-automation",
    name: "Reveal Dashboard — UI Sanity & Filter Automation",
    initiativeType: "Company Testing Initiative",
    employer: "Chargebee (formerly Inai Technologies)",
    timeframe: "Feb 2025 – Sep 2025",
    categoryLabel: "Test Automation",
    filterGroup: "Test Automation",
    shortDescription:
      "Automated Login sanity testing and Filter Panel workflows in the Reveal Dashboard using Selenium WebDriver, Java, and the Page Object Model (POM), alongside codebase migration and CI/CD integration.",
    testingObjective:
      "Strengthen UI test reliability and data integrity for critical dashboard entry and filtering workflows while unifying automated test execution under Chargebee’s CI/CD pipeline.",
    testingApproach: [
      "Designed modular Page Object Model (POM) test suites in Java with Selenium WebDriver for Login sanity checks and Filter Panel behaviors.",
      "Migrated automation test cases from the Inai repository to Chargebee’s codebase with updated Jenkins CI/CD configuration.",
      "Executed cross-browser validation via LambdaTest alongside release-level functional and regression testing.",
    ],
    technologies: [
      "Selenium WebDriver",
      "Java",
      "Page Object Model (POM)",
      "Jenkins",
      "LambdaTest",
      "Postman",
      "Tuskr",
      "JIRA",
    ],
    documentedOutcome:
      "Improved UI test reliability and data integrity, established updated CI/CD execution in Chargebee’s codebase, and supported cross-functional teams in eliminating performance bottlenecks.",
    visualKind: "automation",
    accent: "violet",
    featured: true,
  },
  {
    id: "recordsure-audio-unity",
    name: "Audio Capture & Unity Viewer — End-to-End Quality",
    initiativeType: "Company Testing Initiative",
    employer: "Recordsure, UK (Contract)",
    timeframe: "Oct 2025 – Present",
    categoryLabel: "Web Application & API Testing",
    filterGroup: "Web & Application QA",
    shortDescription:
      "Full lifecycle manual quality ownership and Swagger-based microservices validation across the Audio Capture and Unity Viewer product modules.",
    testingObjective:
      "Validate new feature workflows end-to-end, ensure API and microservices integration accuracy, and surface quality risks prior to release.",
    testingApproach: [
      "Owned requirement analysis, test scenario identification, test case authoring in TestRail, execution, and defect tracking in JIRA.",
      "Conducted functional, regression, exploratory, and integration testing across Audio Capture and Unity Viewer workflows.",
      "Validated REST API responses and microservices integrations using Swagger and Postman.",
    ],
    technologies: ["TestRail", "JIRA", "Swagger", "Postman", "ChatGPT"],
    documentedOutcome:
      "Supported release validation with documented test results and clear quality risk communication across module deliveries.",
    visualKind: "microservices",
    accent: "mint",
  },
  {
    id: "orchestrate-fintech-qa",
    name: "Orchestrate — Fintech Dashboard QA & Release Stability",
    initiativeType: "Company Testing Initiative",
    employer: "Inai Technologies",
    timeframe: "Feb 2023 – Feb 2025",
    categoryLabel: "Regression & API Testing",
    filterGroup: "API & Regression",
    shortDescription:
      "Independent end-to-end quality assurance leadership for the Orchestrate fintech dashboard product, spanning release validation, daily automation monitoring, and API testing.",
    testingObjective:
      "Maintain high release stability across frequent fintech product updates, identify testing risks early, and resolve customer-reported issues accurately.",
    testingApproach: [
      "Analysed business requirements and risk areas to prepare comprehensive test scenarios and test cases.",
      "Executed smoke, sanity, functional, regression, and exploratory testing for product releases.",
      "Analysed daily Selenium automation regression results, performed Postman API validation, and reproduced customer-reported defects for developer investigation.",
    ],
    technologies: [
      "Manual Testing",
      "Functional Testing",
      "Postman",
      "Selenium",
      "SQL",
      "JIRA",
    ],
    documentedOutcome:
      "Reduced release risk through daily regression result analysis and ensured timely defect validation across product releases.",
    visualKind: "regression",
    accent: "coral",
  },
  {
    id: "qapita-equity-api",
    name: "Equity Management Platform — Cap Table & API Validation",
    initiativeType: "Company Testing Initiative",
    employer: "Qapita Fintech",
    timeframe: "Nov 2022 – Jan 2023",
    categoryLabel: "API Testing",
    filterGroup: "API & Regression",
    shortDescription:
      "Requirements-driven validation of equity management workflows—including cap tables and stock options—backed by structured REST API testing.",
    testingObjective:
      "Ensure accuracy of financial equity calculations and strengthen REST API payload consistency across platform endpoints.",
    testingApproach: [
      "Validated cap table and stock option features directly against business requirements.",
      "Strengthened API validation and response consistency checks using Postman and Swagger, tracking defects in Zenhub.",
    ],
    technologies: ["Postman", "Swagger", "REST APIs", "Zenhub"],
    documentedOutcome:
      "Enhanced platform data reliability by strengthening API validation and consistency.",
    visualKind: "api",
    accent: "violet",
  },
  {
    id: "redleaf-gis-analytics",
    name: "GIS Web Applications — Functional & SQL Data Validation",
    initiativeType: "Company Testing Initiative",
    employer: "Redleaf Technologies",
    timeframe: "Aug 2021 – Oct 2022",
    categoryLabel: "Web Application Testing",
    filterGroup: "Web & Application QA",
    shortDescription:
      "Functional verification of GIS-based web applications paired with SQL-level validation supporting accurate geospatial analytics.",
    testingObjective:
      "Improve application usability and verify backend geospatial data accuracy across mapping and analytics workflows.",
    testingApproach: [
      "Verified end-to-end functionality of GIS web applications using ArcGIS and QGIS domain tooling.",
      "Executed SQL-based data validation and defect tracking via Excel and JIRA.",
    ],
    technologies: ["ArcGIS", "QGIS", "SQL", "Excel", "JIRA"],
    documentedOutcome:
      "Achieved a documented 25% improvement in system usability and supported reliable, accurate geospatial analytics.",
    visualKind: "geospatial",
    accent: "mint",
  },
] as const;
