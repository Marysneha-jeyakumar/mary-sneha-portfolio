import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Badge, Button, Card, CtaBand, ctaPrimaryClasses, Eyebrow } from "@/components/ui";
import { hasLink, projects } from "@/data/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { images: [{ url: project.image, alt: `${project.title} screenshot` }] },
  };
}

function CaseSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line pt-8">
      <p className="font-serif text-lg italic text-burgundy">{String(number).padStart(2, "0")}</p>
      <h2 id={`${id}-title`} className="mt-1 font-serif text-3xl font-medium text-navy">
        {title}
      </h2>
      <div className="mt-5 text-base leading-7 text-ink">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const optionalSections = [
    { id: "challenges", title: "Challenges & Technical Decisions", items: project.challenges },
    { id: "results", title: "Results & Outcomes", items: project.results },
    { id: "future", title: "Future Improvements", items: project.futureImprovements },
  ];
  const written = optionalSections.filter((section) => section.items && section.items.length > 0);
  const pending = optionalSections.filter((section) => !section.items || section.items.length === 0);

  const sections = [
    { id: "overview", title: "Project Overview" },
    { id: "problem", title: "Problem Statement" },
    { id: "solution", title: "Proposed Solution" },
    { id: "stack", title: "Technology Stack" },
    { id: "architecture", title: "System Architecture" },
    { id: "implementation", title: "Implementation" },
    ...written.map(({ id, title }) => ({ id, title })),
  ];

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="container-page pb-10 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-ink">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/projects" className="inline-flex items-center gap-1.5 hover:text-burgundy">
                <FiArrowLeft aria-hidden="true" /> Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-navy">
              {project.shortTitle}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="min-w-0">
            <Eyebrow>Case Study</Eyebrow>
            <h1 className="mt-5 font-serif text-[2.4rem] font-medium leading-[1.06] tracking-[-0.02em] text-navy sm:text-5xl lg:text-[3.4rem]">
              {project.title}
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-burgundy">
              {project.category}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink">{project.summary}</p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categories">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="accent">{tag}</Badge>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {hasLink(project.githubUrl) ? (
                <Button href={project.githubUrl} newTab>
                  <FaGithub aria-hidden="true" /> Source code
                </Button>
              ) : null}
              {hasLink(project.demoUrl) ? (
                <Button href={project.demoUrl} variant="secondary" newTab>
                  Live demo <FiArrowUpRight aria-hidden="true" />
                </Button>
              ) : null}
              {hasLink(project.caseStudyUrl) ? (
                <Button href={project.caseStudyUrl} variant="secondary" newTab>
                  Full write-up <FiArrowUpRight aria-hidden="true" />
                </Button>
              ) : null}
              <Button href="#overview" variant="secondary">
                Read the case study <FiArrowDown aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border-[6px] border-paper bg-navy shadow-[0_30px_60px_-30px_rgba(20,42,67,0.5)]">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 640px"
              className="aspect-[16/10] h-auto w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ===== Case study body ===== */}
      <div className="container-page grid gap-12 py-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="Case study sections" className="sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line">
              {sections.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    <span className="mr-2 font-serif italic text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl space-y-12">
          <CaseSection id="overview" number={1} title="Project Overview">
            <p>{project.summary}</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { term: "Category", value: project.category },
                { term: "Focus", value: project.tags.join(", ") },
                { term: "Technologies", value: `${project.techStack.length} tools` },
              ].map((fact) => (
                <Card key={fact.term} tone="beige" className="p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">{fact.term}</dt>
                  <dd className="mt-1 font-serif text-lg leading-snug text-navy">{fact.value}</dd>
                </Card>
              ))}
            </dl>
          </CaseSection>

          <CaseSection id="problem" number={2} title="Problem Statement">
            <p className="font-serif text-xl leading-8 text-navy sm:text-2xl sm:leading-9">{project.problem}</p>
          </CaseSection>

          <CaseSection id="solution" number={3} title="Proposed Solution">
            <p>{project.description}</p>
          </CaseSection>

          <CaseSection id="stack" number={4} title="Technology Stack">
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Badge className="px-3.5 py-1.5 text-sm">{tech}</Badge>
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="architecture" number={5} title="System Architecture">
            <p className="text-sm text-ink-muted">The project&apos;s stack, grouped by layer.</p>
            <ol className="mt-5">
              {project.architecture.map((layer, i) => (
                <li key={layer.layer}>
                  <Card tone={i % 2 === 0 ? "paper" : "mist"} className="grid gap-3 p-4 sm:grid-cols-[180px_1fr] sm:items-center sm:p-5">
                    <p className="font-serif text-lg font-medium text-navy">{layer.layer}</p>
                    <p className="text-sm text-ink">{layer.technologies.join(" · ")}</p>
                  </Card>
                  {i < project.architecture.length - 1 ? (
                    <span aria-hidden="true" className="mx-auto flex h-7 w-px justify-center bg-line-strong" />
                  ) : null}
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection id="implementation" number={6} title="Implementation">
            <ol className="grid gap-3 sm:grid-cols-2">
              {project.implementation.map((step, i) => (
                <li key={step} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
                  <span className="font-serif text-lg italic text-burgundy">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-medium text-navy">{step}</span>
                </li>
              ))}
            </ol>
          </CaseSection>

          {written.map((section, i) => (
            <CaseSection key={section.id} id={section.id} number={7 + i} title={section.title}>
              <BulletList items={section.items ?? []} />
            </CaseSection>
          ))}

          {pending.length > 0 ? (
            <Card tone="beige" className="p-6">
              <p className="font-serif text-xl text-navy">More of this case study is being written</p>
              <p className="mt-2 text-sm leading-6 text-ink">
                Still to come: {pending.map((section) => section.title.toLowerCase()).join(", ")}.
              </p>
            </Card>
          ) : null}
        </article>
      </div>

      {/* ===== Previous / next ===== */}
      <nav aria-label="More projects" className="container-page grid gap-4 py-10 sm:grid-cols-2">
        {[
          { label: "Previous project", item: previous, icon: <FiArrowLeft aria-hidden="true" />, align: "" },
          { label: "Next project", item: next, icon: <FiArrowRight aria-hidden="true" />, align: "sm:text-right" },
        ].map(({ label, item, icon, align }) => (
          <Link
            key={label}
            href={`/projects/${item.slug}`}
            className={`group rounded-[var(--radius-card)] border border-line bg-paper p-5 transition hover:-translate-y-0.5 hover:border-rose ${align}`}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {label === "Previous project" ? icon : null}
              {label}
              {label === "Next project" ? icon : null}
            </span>
            <span className="mt-1 block font-serif text-xl text-navy group-hover:text-burgundy">{item.title}</span>
          </Link>
        ))}
      </nav>

      <section className="container-page pt-6">
        <CtaBand
          title={
            <>
              Interested in this <em className="italic text-rose">work</em>?
            </>
          }
          text="I'm happy to walk through the design and technical decisions behind any of my projects."
        >
          <Button href="/contact" className={ctaPrimaryClasses}>
            Contact Me <FiArrowRight aria-hidden="true" />
          </Button>
          <Button href="/projects" variant="inverse">
            All Projects
          </Button>
        </CtaBand>
      </section>
    </>
  );
}
