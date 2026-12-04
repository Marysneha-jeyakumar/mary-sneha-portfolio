export const siteConfig = {
  name: "Mary Sneha",
  fullName: "Mary Sneha Jeyakumar",
  /** Headline shown above the Home hero heading. */
  headline: "AI Engineer & Product Builder",
  tagline: "Think. Engineer. Build. Deploy.",
  monogram: "MS",
  title: "Mary Sneha | AI & Data Science Portfolio",
  description:
    "AI and Data Science portfolio of Mary Sneha, showcasing practical software, machine learning, data science, analytics, and full-stack case-study projects.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  role: "AI & Data Science Developer",
  location: "Sri Lanka",
  availability: "Open to internships, collaborations, and entry-level opportunities.",

  email: "jeyakumarsneha21@gmail.com",
  github: "https://github.com/Marysneha-jeyakumar",
  linkedin: "https://www.linkedin.com/in/mary-sneha",
  resume: "/resume.pdf",

  keywords: [
    "Mary Sneha",
    "AI Portfolio",
    "Data Science Portfolio",
    "Machine Learning",
    "Full Stack Developer",
    "Next.js Portfolio",
    "Python",
    "SQL",
    "React",
    "MLOps",
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Technology", href: "/technology" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
