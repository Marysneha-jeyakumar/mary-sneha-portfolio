import { Card, IconBox, type IconName } from "@/components/ui";

// How the stack fits together when building a product. Every tool listed here
// is already part of the skills list or a project's stack.
const steps: { title: string; text: string; tools: string[]; icon: IconName }[] = [
  {
    title: "Explore & prepare data",
    text: "Analyse the data and shape it into clean, usable features.",
    tools: ["Python", "Pandas", "SQL"],
    icon: "python",
  },
  {
    title: "Model & evaluate",
    text: "Train, evaluate, and explain models before trusting them.",
    tools: ["Scikit-learn", "XGBoost", "SHAP"],
    icon: "brain",
  },
  {
    title: "Serve through APIs",
    text: "Expose models and business logic through typed APIs.",
    tools: ["FastAPI", "Node.js", "Pydantic"],
    icon: "server",
  },
  {
    title: "Build the interface",
    text: "Turn results into responsive, usable product screens.",
    tools: ["React", "Next.js", "Tailwind CSS"],
    icon: "react",
  },
  {
    title: "Store & ship",
    text: "Persist data, version the code, and deploy.",
    tools: ["PostgreSQL", "Docker", "Vercel"],
    icon: "docker",
  },
];

const benefits: { title: string; icon: IconName }[] = [
  { title: "Reproducible & Reliable", icon: "code" },
  { title: "Scalable Architecture", icon: "layers" },
  { title: "Monitored & Improved", icon: "pie" },
];

export default function DevWorkflow() {
  return (
    <div>
      <ol className="relative grid gap-4 md:grid-cols-5 md:gap-3">
        <span
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-[2.1rem] hidden border-t-2 border-dashed border-rose md:block"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-[2.1rem] top-8 border-l-2 border-dashed border-rose md:hidden"
        />

        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
            <IconBox
              icon={step.icon}
              className="h-[4.2rem] w-[4.2rem] rounded-2xl border border-line bg-paper shadow-sm"
              iconClassName="text-2xl"
            />
            <div className="min-w-0 md:mt-4">
              <p className="font-serif text-sm italic text-burgundy">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-0.5 font-serif text-lg font-medium leading-snug text-navy">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink">{step.text}</p>
              <p className="mt-2 text-xs font-medium text-ink-muted">{step.tools.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>

      <Card tone="beige" className="mt-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div className="flex gap-4">
          <IconBox icon="chart" className="h-12 w-12 bg-paper" />
          <div>
            <h3 className="font-serif text-xl font-medium text-navy">Monitoring &amp; Feedback</h3>
            <p className="mt-1 text-sm leading-6 text-ink">
              Model outputs and user feedback help improve performance,
              reliability, and decision-making over time.
            </p>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {benefits.map((item) => (
            <li key={item.title} className="flex items-center gap-3">
              <IconBox icon={item.icon} className="h-9 w-9 rounded-lg bg-paper" iconClassName="text-sm" />
              <span className="text-sm font-medium leading-5 text-navy">{item.title}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
