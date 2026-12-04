import type { Metadata } from "next";
import { FiArrowRight } from "react-icons/fi";
import FeaturedCarousel from "@/components/projects/FeaturedCarousel";
import ProjectCatalogue from "@/components/projects/ProjectCatalogue";
import { Accent, Button, CtaBand, ctaPrimaryClasses, Reveal, SectionHeading } from "@/components/ui";
import { projects } from "@/data/projects";
import NextPageNavigation from "@/components/layout/NextPageNavigation";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI, machine learning, data science, and full-stack products built by Mary Sneha, with a case study for each.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>

      {/* ===== Featured product ===== */}
      <section className="container-page py-12 sm:py-16">
        <FeaturedCarousel projects={projects} />
      </section>

      {/* ===== Product catalogue + filters ===== */}
      <section id="catalogue" className="container-page py-12" aria-labelledby="catalogue-title">
        <Reveal>
          <SectionHeading
            id="catalogue-title"
            eyebrow="Product Catalogue"
            title={
              <>
                More <Accent>Products</Accent>
              </>
            }
            intro={
              <p>
                Every project opens a case study: the problem, the solution, the
                stack and how it was built.
              </p>
            }
          />
          <div className="mt-8">
            <ProjectCatalogue projects={projects} />
          </div>
        </Reveal>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="container-page pt-10">
        <Reveal>
          <CtaBand
            title={
              <>
                Have a product in <em className="italic text-rose">mind</em>?
              </>
            }
            text="I'm open to internships, collaborations, and entry-level opportunities. Let's talk about what you're building."
          >
            <Button href="/contact" className={ctaPrimaryClasses}>
              Contact Me <FiArrowRight aria-hidden="true" />
            </Button>
          </CtaBand>
        </Reveal>
      </section>

      <NextPageNavigation current="/projects" />
    </>
  );
}
