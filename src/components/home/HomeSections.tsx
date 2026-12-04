import { FiArrowRight } from "react-icons/fi";
import type { IconName } from "@/components/ui";
import PinnedTimeline from "@/components/journey/PinnedTimeline";
import { Accent, Badge, Button, Card, IconBox, Reveal, SectionHeading } from "@/components/ui";
import { buildAreas } from "@/data/buildAreas";
import { certificationItems, educationItems } from "@/data/education";
import { experienceItems } from "@/data/experience";
import { journeyItems } from "@/data/journey";
import { principles } from "@/data/principles";
import { siteConfig } from "@/data/site";

/* ------------------------------------------------------------------ */
/* My Approach — four connected steps under the hero                   */
/* ------------------------------------------------------------------ */
const approachSteps: { title: string; text: string; icon: IconName; tone: string }[] = [
  { title: "Think", text: "Understand problems and identify opportunities.", icon: "bulb", tone: "bg-burgundy-soft/70" },
  { title: "Engineer", text: "Design systems and plan practical solutions.", icon: "code", tone: "bg-mist/70" },
  { title: "Build", text: "Develop applications, models and workflows.", icon: "layers", tone: "bg-burgundy-soft/70" },
  { title: "Deploy", text: "Deliver, monitor and continuously improve.", icon: "rocket", tone: "bg-mist/70" },
];

function StepConnector() {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center justify-center py-1 lg:px-0.5 lg:py-0">
      <span className="hidden h-px w-2 bg-burgundy/40 lg:block" />
      <span className="flex h-8 w-8 rotate-90 items-center justify-center rounded-full border border-burgundy/60 bg-cream text-burgundy lg:rotate-0">
        <FiArrowRight className="text-sm" />
      </span>
      <span className="hidden h-px w-2 bg-burgundy/40 lg:block" />
    </span>
  );
}

export function ApproachSteps() {
  return (
    <section aria-labelledby="approach-title" className="border-t border-line">
      <div className="container-page py-10 sm:py-12">
        <Reveal>
          <SectionHeading
            id="approach-title"
            eyebrow="My Approach"
            title="How I approach engineering"
            intro={<p>From understanding a problem to delivering a working solution.</p>}
          />

          <ol className="mt-7 flex flex-col items-stretch lg:flex-row lg:items-center">
            {approachSteps.map((step, index) => (
              <li key={step.title} className="flex flex-col lg:flex-1 lg:flex-row lg:items-stretch">
                <div className={`flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl px-4 py-4 lg:self-stretch ${step.tone}`}>
                  <IconBox
                    icon={step.icon}
                    className="h-12 w-12 rounded-xl bg-paper text-burgundy"
                    iconClassName="text-[1.35rem]"
                  />
                  <div className="min-w-0">
                    <h3 className="whitespace-nowrap font-serif text-lg font-medium text-navy xl:text-xl">
                      {String(index + 1).padStart(2, "0")} · {step.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-5 text-ink">{step.text}</p>
                  </div>
                </div>
                {index < approachSteps.length - 1 ? <StepConnector /> : null}
              </li>
            ))}
          </ol>

          <p className="mt-8 flex items-center gap-4 font-serif text-xl italic text-burgundy sm:text-2xl">
            <span aria-hidden="true" className="h-px flex-1 bg-burgundy/40" />
            {siteConfig.tagline}
            <span aria-hidden="true" className="h-px flex-1 bg-burgundy/40" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What I Build — editorial numbered list                              */
/* ------------------------------------------------------------------ */
export function WhatIBuild() {
  return (
    <section
      id="build"
      aria-labelledby="build-title"
      className="container-page grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
    >
      <Reveal>
        <SectionHeading
          id="build-title"
          eyebrow="What I Build"
          title={
            <>
              Useful <Accent>AI/Data</Accent> products, end to end
            </>
          }
          intro={
            <>
              <p>
                I build end-to-end AI and data products that turn raw data into
                practical, deployable solutions — combining data pipelines,
                analytics, machine learning, APIs, and software engineering.
              </p>
              <p className="mt-4 text-ink-muted">
                Every project is documented as a case study that explains what I
                built and why I made each technical decision.
              </p>
            </>
          }
        />
      </Reveal>

      <Reveal delay={0.08}>
        <ol className="border-t border-line">
          {buildAreas.map((area, index) => (
            <li
              key={area.title}
              className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-1 border-b border-line py-5 sm:grid-cols-[3rem_auto_1fr] sm:items-center"
            >
              <span className="row-span-2 font-serif text-2xl italic text-burgundy sm:row-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <IconBox icon={area.icon} className="hidden h-11 w-11 sm:inline-flex" iconClassName="text-lg" />
              <div className="min-w-0 sm:pl-1">
                <h3 className="font-serif text-xl font-medium text-navy">{area.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink">{area.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Journey — horizontal pinned-card timeline                           */
/* ------------------------------------------------------------------ */
export function JourneySection() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="py-16">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="journey-title"
            eyebrow="My Story"
            title={
              <>
                My <Accent>Journey</Accent>
              </>
            }
            intro={
              <p>
                From academic study to building practical projects — the
                education, certifications, and work that shape how I build
                software, data, and AI products.
              </p>
            }
          />
        </Reveal>

        <div className="mt-6">
          <PinnedTimeline items={journeyItems} />
          <p className="text-center text-sm text-ink-muted lg:hidden">
            Swipe to see the full timeline →
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Work experience — renders only when entries exist                   */
/* ------------------------------------------------------------------ */
export function ExperienceSection() {
  if (experienceItems.length === 0) return null;

  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page py-16">
      <Reveal>
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title={
            <>
              Work <Accent>Experience</Accent>
            </>
          }
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {experienceItems.map((item) => (
            <Card key={`${item.company}-${item.role}`} as="article" className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">
                {item.period}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-navy">{item.role}</h3>
              <p className="mt-1 font-medium text-ink">{item.company}</p>
              <p className="mt-4 text-sm leading-6 text-ink">{item.description}</p>
              {item.responsibilities.length > 0 ? (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-6 text-ink marker:text-burgundy">
                  {item.responsibilities.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {item.technologies.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Education + Certifications — asymmetric two-column band             */
/* ------------------------------------------------------------------ */
export function EducationSection() {
  return (
    <section className="container-page grid gap-12 py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <Reveal>
        <div id="education">
          <SectionHeading
            id="education-title"
            eyebrow="Education"
            title={
              <>
                Academic <Accent>Foundation</Accent>
              </>
            }
          />
          {educationItems.map((item) => (
            <Card key={item.qualification} as="article" tone="rose" className="mt-8 p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <IconBox icon={item.icon} className="h-14 w-14 rounded-2xl bg-paper" iconClassName="text-2xl" />
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-navy sm:text-[1.7rem]">
                    {item.qualification}
                  </h3>
                  <p className="mt-2 font-medium text-ink">{item.institution}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge>{item.status}</Badge>
                    <Badge>{item.period}</Badge>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-ink">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
                    {item.focusAreas.map((focus) => (
                      <li key={focus}>
                        <Badge variant="accent" className="bg-paper">
                          {focus}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div id="certifications">
          <SectionHeading
            id="certifications-title"
            eyebrow="Certifications"
            title={
              <>
                Professional <Accent>Learning</Accent>
              </>
            }
          />
          <div className="mt-8 grid gap-5">
            {certificationItems.map((item) => (
              <Card key={item.title} as="article" tone="mist" className="flex flex-col p-6">
                <div className="flex items-start gap-4">
                  <IconBox icon={item.icon} className="bg-paper" />
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl font-medium text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink">
                      {item.issuer} · {item.completed}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-ink">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
                  {item.skills.map((skill) => (
                    <li key={skill}>
                      <Badge>{skill}</Badge>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Button href={item.certificateUrl} variant="secondary" size="sm" newTab>
                    View Certificate <FiArrowRight aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About + personal approach                                           */
/* ------------------------------------------------------------------ */
// Diagonal pattern so the 2×2 grid alternates paper / beige / mist / paper.
const approachTones = ["paper", "beige", "mist", "paper"] as const;

export function ApproachSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
    >
      <Reveal>
        <SectionHeading
          id="about-title"
          eyebrow="About Me"
          title={
            <>
              How I <Accent>work</Accent>
            </>
          }
          intro={
            <>
              <p>
                I&apos;m {siteConfig.name}, a developer focused on building
                practical software, data, and AI systems. I enjoy working across
                the development lifecycle — from interfaces and backend services
                to data pipelines, machine learning, analytics, and intelligent
                automation.
              </p>
              <p className="mt-4 text-ink-muted">
                I&apos;m based in {siteConfig.location}.
              </p>
            </>
          }
        />
      </Reveal>

      <Reveal delay={0.08}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {principles.map((item, index) => {
            const tone = approachTones[index % approachTones.length];
            return (
            <li key={item.title}>
              <Card tone={tone} className="h-full p-6">
                <IconBox icon={item.icon} className={tone === "paper" ? "" : "bg-paper"} />
                <h3 className="mt-4 font-serif text-xl font-medium text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink">{item.description}</p>
              </Card>
            </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
