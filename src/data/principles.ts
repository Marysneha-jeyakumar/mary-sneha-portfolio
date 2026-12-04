import { currentlyLearningTags } from "@/data/techTags";
import type { Principle } from "@/types/portfolio";

// How I work — built from the original About principles and "What I Build" text.
export const principles: Principle[] = [
  {
    title: "Problem-solving",
    icon: "puzzle",
    description:
      "I start by understanding the problem, constraints, and users before choosing the solution.",
  },
  {
    title: "Learning new technologies",
    icon: "book",
    description: `I extend my toolkit through study and hands-on projects. Right now I'm focusing on ${currentlyLearningTags
      .slice(0, -1)
      .join(", ")
      .toLowerCase()}, and ${currentlyLearningTags.at(-1)?.toLowerCase()}.`,
  },
  {
    title: "Building software products",
    icon: "tool",
    description:
      "I build practical systems with clear architecture that can evolve, scale, and be improved.",
  },
  {
    title: "Engineering reliable solutions",
    icon: "chart",
    description:
      "I focus on clean architecture and reliable workflows, and use data, experiments, and measurable results to guide technical decisions.",
  },
];
