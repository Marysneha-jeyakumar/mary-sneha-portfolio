import type { SkillCategory } from "@/types/portfolio";

// Six technology areas. Every technology here already appears in the
// portfolio — either in the original skills list or in a project's stack.
// No proficiency levels are claimed.
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    shortTitle: "Frontend",
    icon: "react",
    description:
      "Technologies I use to build responsive and user-friendly interfaces.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML/CSS"],
    highlights: ["React", "Next.js", "TypeScript"],
    tone: "slate",
  },
  {
    title: "Backend Engineering",
    shortTitle: "Backend",
    icon: "fastapi",
    description:
      "Tools and frameworks I use to build APIs and backend services.",
    skills: ["FastAPI", "Node.js", "Spring Boot", "REST APIs", "Pydantic", "JWT Authentication"],
    highlights: ["FastAPI", "Node.js", "Spring Boot"],
    tone: "rose",
  },
  {
    title: "AI & Machine Learning",
    shortTitle: "AI & ML",
    icon: "brain",
    description:
      "Libraries I use to train, evaluate, and explain models, and to add AI to applications.",
    skills: ["Scikit-learn", "XGBoost", "CatBoost", "imbalanced-learn", "SHAP", "OpenAI API"],
    highlights: ["Scikit-learn", "XGBoost", "SHAP"],
    tone: "gold",
  },
  {
    title: "Data Science & Analytics",
    shortTitle: "Data",
    icon: "python",
    description:
      "Languages and libraries I use to explore, analyse, and visualise data.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib"],
    highlights: ["Python", "Pandas", "SQL"],
    tone: "slate",
  },
  {
    title: "Databases",
    shortTitle: "Databases",
    icon: "database",
    description:
      "Databases and storage tools I use in software and data projects.",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "SQLite"],
    highlights: ["PostgreSQL", "MongoDB", "MySQL"],
    tone: "rose",
  },
  {
    title: "Cloud & DevOps",
    shortTitle: "DevOps",
    icon: "docker",
    description:
      "Tools I use for development, deployment, version control, and workflows.",
    skills: ["Docker", "Git", "GitHub", "Vercel", "VS Code"],
    highlights: ["Docker", "Git", "Vercel"],
    tone: "gold",
  },
];

export const technologyCount = skillCategories.reduce(
  (total, category) => total + category.skills.length,
  0,
);
