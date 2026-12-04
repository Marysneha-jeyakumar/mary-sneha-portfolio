"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import ProductCard from "@/components/projects/ProductCard";
import { projectFilters, type Project, type ProjectFilter } from "@/types/portfolio";

type Filter = "All" | ProjectFilter;

const filters: Filter[] = ["All", ...projectFilters];

export default function ProjectCatalogue({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<Filter>("All");

  const countFor = (filter: Filter) =>
    filter === "All" ? projects.length : projects.filter((p) => p.tags.includes(filter)).length;

  const visible =
    active === "All" ? projects : projects.filter((project) => project.tags.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-1 flex flex-wrap gap-2">
        {filters.map((filter) => {
          const isActive = filter === active;
          const count = countFor(filter);

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-burgundy bg-burgundy text-white"
                  : "border-line-strong/70 bg-paper text-navy hover:border-burgundy hover:text-burgundy"
              }`}
            >
              {filter}
              <span
                className={`rounded-full px-1.5 text-xs ${
                  isActive ? "bg-white/20 text-white" : "bg-beige text-ink"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {visible.length > 0 ? (
        <motion.ul layout={!reduceMotion} className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <ProductCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-line-strong bg-paper/60 px-6 py-10 text-center">
          <p className="font-serif text-xl text-navy">No {active} projects yet</p>
          <p className="mt-2 text-sm text-ink">
            Projects in this category will appear here once they&apos;re added.
          </p>
          <button
            type="button"
            onClick={() => setActive("All")}
            className="mt-4 text-sm font-medium text-burgundy hover:text-burgundy-dark"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}
