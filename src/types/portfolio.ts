import type { IconName } from "@/components/ui/IconBox";

export type SkillCategory = {
  title: string;
  /** Short label for the connected technology cards and anchors. */
  shortTitle: string;
  icon: IconName;
  description: string;
  skills: string[];
  /** Short stack names shown on the connected technology cards. */
  highlights: string[];
  /** Decorative border colour for the technology card. */
  tone: "slate" | "gold" | "rose";
};

export type FocusArea = {
  title: string;
  icon: IconName;
  description: string;
};

export type Principle = {
  title: string;
  icon: IconName;
  description: string;
};

export type StudyArea = {
  title: string;
  icon: IconName;
  description: string;
};

export const projectFilters = ["AI / ML", "Full Stack", "Data Science", "IoT", "Automation"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type ArchitectureLayer = {
  layer: string;
  technologies: string[];
};

export type Project = {
  slug: string;
  title: string;
  /** Short display name for compact cards. */
  shortTitle: string;
  category: string;
  /** Filter groups this project belongs to. */
  tags: ProjectFilter[];
  /** One or two lines for compact catalogue cards. */
  summary: string;
  description: string;
  /** Problem statement shown on the case-study page. */
  problem: string;
  image: string;
  techStack: string[];
  /** The project's stack grouped by layer (no assumptions beyond the stack). */
  architecture: ArchitectureLayer[];
  /** Implementation steps / features taken from the project description. */
  implementation: string[];
  /** Optional case-study sections — leave empty until written. */
  challenges?: string[];
  results?: string[];
  futureImprovements?: string[];
  /** Leave empty until a real URL exists — links are hidden when empty. */
  caseStudyUrl: string;
  githubUrl: string;
  demoUrl?: string;
};

export type ContactItem = {
  label: string;
  value: string;
  href?: string;
  icon: IconName;
};

export type EducationItem = {
  title: string;
  institution: string;
  qualification: string;
  period: string;
  status: string;
  description: string;
  focusAreas: string[];
  icon: IconName;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  completed: string;
  description: string;
  skills: string[];
  certificateUrl: string;
  icon: IconName;
};

export type JourneyItem = {
  label: string;
  title: string;
  description: string;
  /** Leave undefined when no date is known — never guess one. */
  period?: string;
  icon: IconName;
  tone: "beige" | "mist" | "rose" | "paper";
  link?: { label: string; href: string };
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
};
