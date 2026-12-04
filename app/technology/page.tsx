import type { Metadata } from "next";
import DevWorkflow from "@/components/technology/DevWorkflow";
import TechChain from "@/components/technology/TechChain";
import { FiArrowRight } from "react-icons/fi";
import {
  Accent,
  Badge,
  Button,
  Card,
  CtaBand,
  ctaPrimaryClasses,
  IconBox,
  PageHeader,
  Reveal,
  SectionHeading,
} from "@/components/ui";
import { skillCategories } from "@/data/skills";
import NextPageNavigation from "@/components/layout/NextPageNavigation";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "The frontend, backend, AI & machine learning, data, database, and DevOps technologies Mary Sneha uses to build software products.",
  alternates: { canonical: "/technology" },
};

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const cardTones = ["paper", "mist", "beige"] as const;

export default function TechnologyPage() {
  return (
    <>
      {/* ===== Introduction ===== */}
      <section className="container-page pb-6 pt-12 sm:pt-16">
        <PageHeader
          eyebrow="Technology"
          size="xl"
          title={
            <>
              The tools behind what I <Accent>build</Accent>
            </>
          }
          intro={
            <p className="max-w-3xl">
              I work across software development, AI, machine learning, data
              science, and application engineering — from frontend interfaces
              and backend APIs to models, databases, and deployment. These are
              the technologies I use across my projects.
            </p>
          }
        />
      </section>

      {/* ===== Connected technology cards ===== */}
      <section aria-label="Connected technology stack" className="py-6">
        <TechChain categories={skillCategories} />

        <div className="container-page mt-6">
          <p className="flex items-center gap-4 text-center font-serif text-lg italic text-ink sm:text-xl">
            <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
            A connected toolkit — from interface to deployment
            <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {skillCategories.map((category) => (
              <li key={category.title}>
                <a
                  href={`#${slugify(category.title)}`}
                  className="inline-flex rounded-full border border-mist-deep bg-mist px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  {category.shortTitle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Technology categories ===== */}
      <section className="container-page py-16" aria-labelledby="categories-title">
        <Reveal>
          <SectionHeading
            id="categories-title"
            eyebrow="Categories"
            title={
              <>
                Six areas, one <Accent>stack</Accent>
              </>
            }
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                as="article"
                id={slugify(category.title)}
                tone={cardTones[index % cardTones.length]}
                className="flex flex-col p-6"
              >
                <div className="flex items-center gap-4">
                  <IconBox icon={category.icon} className={cardTones[index % cardTones.length] === "paper" ? "" : "bg-paper"} />
                  <h3 className="font-serif text-xl font-medium leading-snug text-navy">
                    {category.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-ink">{category.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`${category.title} technologies`}>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <Badge>{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ===== Development workflow ===== */}
      <section className="container-page py-16" aria-labelledby="workflow-title">
        <Reveal>
          <SectionHeading
            id="workflow-title"
            eyebrow="Workflow"
            title={
              <>
                From data to <Accent>deployed product</Accent>
              </>
            }
            intro={
              <p>
                How these technologies fit together when I take an idea from
                experimentation to a working product.
              </p>
            }
          />
          <div className="mt-10">
            <DevWorkflow />
          </div>
        </Reveal>
      </section>

      {/* ===== Call to action ===== */}
      <section className="container-page pt-10">
        <Reveal>
          <CtaBand
            title={
              <>
                Ready to See What I <em className="italic text-rose">Build</em>?
              </>
            }
            text="Explore the projects and practical solutions I've developed using these technologies."
          >
            <Button href="/projects" className={ctaPrimaryClasses}>
              Explore My Projects <FiArrowRight aria-hidden="true" />
            </Button>
          </CtaBand>
        </Reveal>
      </section>

      <NextPageNavigation current="/technology" />
    </>
  );
}
