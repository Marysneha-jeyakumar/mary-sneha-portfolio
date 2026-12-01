import type { Project } from "@/types/portfolio";

// NOTE: `problem`, `summary`, `architecture` and `implementation` are derived
// only from each project's existing description and tech stack — please review.
// `challenges`, `results` and `futureImprovements` are intentionally empty:
// add them when written; the case-study page shows them only when present.
// `caseStudyUrl` / `githubUrl` stay empty until real links exist; the UI
// hides those links while they are empty.
export const projects: Project[] = [
  {
    slug: "fraud-detection",
    title: "End-to-End Fraud Detection System",
    shortTitle: "Fraud Detection",
    category: "Machine Learning / MLOps Foundation",
    tags: ["AI / ML", "Data Science"],
    summary:
      "Classical ML pipeline that detects fraud in imbalanced transaction data, with SHAP explainability.",
    description:
      "Built a classical machine learning fraud detection pipeline covering EDA, preprocessing, feature engineering, imbalance handling, model training, evaluation, threshold tuning, and SHAP explainability.",
    problem:
      "Fraudulent transactions are rare, so a model has to detect them in highly imbalanced data and explain its decisions.",
    image: "/images/projects/fraud-detection-system.png",
    techStack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "CatBoost",
      "SHAP",
      "imbalanced-learn",
      "Matplotlib",
    ],
    architecture: [
      { layer: "Data preparation", technologies: ["Python", "Pandas"] },
      { layer: "Modelling", technologies: ["Scikit-learn", "XGBoost", "CatBoost", "imbalanced-learn"] },
      { layer: "Explainability", technologies: ["SHAP"] },
      { layer: "Analysis & visualisation", technologies: ["Matplotlib"] },
    ],
    implementation: [
      "Exploratory data analysis",
      "Preprocessing and feature engineering",
      "Class-imbalance handling",
      "Model training and evaluation",
      "Decision-threshold tuning",
      "SHAP explainability",
    ],
    caseStudyUrl: "",
    githubUrl: "",
  },
  {
    slug: "sugarsense",
    title: "SugarSense: Diabetes Risk Estimation API",
    shortTitle: "SugarSense",
    category: "ML / Data Science / Backend API",
    tags: ["AI / ML", "Data Science", "Full Stack"],
    summary:
      "Explainable ML API that estimates diabetes risk with calibrated probabilities and downloadable reports.",
    description:
      "Built an explainable machine learning API for diabetes risk estimation using preprocessing, model evaluation, probability calibration, SHAP explanations, FastAPI integration, and downloadable reports.",
    problem:
      "Diabetes risk estimates are only useful if they are calibrated, explainable, and easy for an application to request.",
    image: "/images/projects/sugarsense-diabetes-risk-api.png",
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "SHAP",
      "FastAPI",
      "Pydantic",
      "SQLAlchemy",
      "SQLite",
      "JWT Authentication",
      "React",
      "Tailwind CSS",
      "Recharts",
    ],
    architecture: [
      { layer: "Data & model", technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Random Forest", "SHAP"] },
      { layer: "API", technologies: ["FastAPI", "Pydantic", "JWT Authentication"] },
      { layer: "Storage", technologies: ["SQLAlchemy", "SQLite"] },
      { layer: "Interface", technologies: ["React", "Tailwind CSS", "Recharts"] },
    ],
    implementation: [
      "Data preprocessing",
      "Model evaluation",
      "Probability calibration",
      "SHAP explanations",
      "FastAPI integration",
      "Downloadable reports",
    ],
    caseStudyUrl: "",
    githubUrl: "",
  },
  {
    slug: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    shortTitle: "Resume Analyzer",
    category: "Full-Stack AI / NLP Application",
    tags: ["AI / ML", "Full Stack"],
    summary:
      "Full-stack AI platform that compares resumes with job descriptions and returns structured feedback.",
    description:
      "Built an AI-powered resume analysis platform that compares resumes with job descriptions and generates structured feedback including match score, skills analysis, weak sections, and improvement suggestions.",
    problem:
      "Comparing a resume against a job description by hand is slow and rarely produces structured, actionable feedback.",
    image: "/images/projects/ai-resume-analyzer.png",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "OpenAI API",
      "Zod",
      "pdf-parse",
      "mammoth",
      "Next.js API Routes",
      "Vercel",
    ],
    architecture: [
      { layer: "Interface", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { layer: "API & validation", technologies: ["Next.js API Routes", "Zod"] },
      { layer: "Document parsing", technologies: ["pdf-parse", "mammoth"] },
      { layer: "AI analysis", technologies: ["OpenAI API"] },
      { layer: "Data & auth", technologies: ["Supabase", "PostgreSQL", "Supabase Auth"] },
      { layer: "Hosting", technologies: ["Vercel"] },
    ],
    implementation: [
      "Resume and job-description comparison",
      "Match score",
      "Skills analysis",
      "Weak-section detection",
      "Improvement suggestions",
    ],
    caseStudyUrl: "",
    githubUrl: "",
  },
];

export function hasLink(url?: string): url is string {
  return Boolean(url && url.trim() !== "" && url !== "#");
}
