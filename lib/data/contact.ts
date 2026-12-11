export interface ContactChannel {
  id: "email" | "linkedin" | "github";
  type: string;
  label: string;
  href: string;
  actionLabel: string;
  external?: boolean;
  accent: "violet" | "mint" | "coral";
}

export const CONTACT_INTRO = {
  eyebrow: "LET'S CONNECT",
  heading: "Have a project or opportunity in mind?",
  supportingText:
    "If you’re hiring for a Senior QA Engineer role, scaling test automation, or looking for quality engineering leadership across web and API systems, I’d welcome a conversation.",
} as const;

export const CONTACT_DETAILS = {
  email: "priyasivaguru99@gmail.com",
  emailHref: "mailto:priyasivaguru99@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/priya-srinivasan-99ba16191/",
  linkedinHandle: "/in/priya-srinivasan-99ba16191",
  githubUrl: "https://github.com/Priyasri1012",
  githubHandle: "github.com/Priyasri1012",
} as const;

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    type: "Email",
    label: CONTACT_DETAILS.email,
    href: CONTACT_DETAILS.emailHref,
    actionLabel: "Send an email",
    external: false,
    accent: "violet",
  },
  {
    id: "linkedin",
    type: "LinkedIn",
    label: CONTACT_DETAILS.linkedinHandle,
    href: CONTACT_DETAILS.linkedinUrl,
    actionLabel: "View LinkedIn profile",
    external: true,
    accent: "mint",
  },
  {
    id: "github",
    type: "GitHub",
    label: CONTACT_DETAILS.githubHandle,
    href: CONTACT_DETAILS.githubUrl,
    actionLabel: "View GitHub profile",
    external: true,
    accent: "coral",
  },
] as const;

export const FOOTER_CONTENT = {
  name: "Priya Srinivasan",
  role: "Senior QA Engineer",
  closingMessage: "Building quality into every release.",
} as const;
