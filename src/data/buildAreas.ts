import type { IconName } from "@/components/ui/IconBox";
import type { FocusArea } from "@/types/portfolio";

// "What I Build" — wording supplied by Mary for the branching diagram.
export const buildIntro =
  "Practical, data-driven and AI-powered solutions — from analysis to real-world products.";

export const buildRoot: { title: string; description: string; icon: IconName } = {
  title: "Practical AI Product Engineering",
  description:
    "I build end-to-end, AI-enabled products that turn data into useful, real-world solutions.",
  icon: "laptop",
};

export type BuildGroup = { label: string; areas: FocusArea[] };

export const buildGroups: BuildGroup[] = [
  {
    label: "Data & AI Foundation",
    areas: [
      {
        title: "Data Science & Analytics",
        icon: "chartColumn",
        description:
          "Turn data into insights through exploration, modeling, and visualization.",
      },
      {
        title: "AI & Machine Learning",
        icon: "brainOutline",
        description: "Build, train, and deploy ML models to solve real-world problems.",
      },
    ],
  },
  {
    label: "Product Development",
    areas: [
      {
        title: "Full-Stack Development",
        icon: "layers",
        description:
          "Design and build end-to-end web applications that are functional, scalable, and user-friendly.",
      },
      {
        title: "AI-Powered Applications",
        icon: "sparkles",
        description:
          "Create intelligent tools and experiences that use AI to add real value.",
      },
      {
        title: "Data-Driven Products",
        icon: "box",
        description:
          "Build products that are guided by data, metrics, and real user needs.",
      },
    ],
  },
];
