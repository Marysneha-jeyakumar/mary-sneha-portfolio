import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { navLinks } from "@/data/site";

type MainRoute = (typeof navLinks)[number]["href"];

type NextPage = {
  href: MainRoute;
  heading: string;
  description: string;
  buttonLabel: string;
};

// The reading order of the portfolio: Home → Technology → Projects → Contact → Home.
const nextPages: Record<MainRoute, NextPage> = {
  "/": {
    href: "/technology",
    heading: "Explore My Technology",
    description:
      "Discover the technologies, frameworks and tools I use to build practical software and AI products.",
    buttonLabel: "Explore My Technology",
  },
  "/technology": {
    href: "/projects",
    heading: "Explore My Projects",
    description:
      "Take a closer look at the products and engineering solutions I've developed.",
    buttonLabel: "Explore My Projects",
  },
  "/projects": {
    href: "/contact",
    heading: "Have a Project in Mind?",
    description: "Let's connect and discuss ideas, collaborations or opportunities.",
    buttonLabel: "Let's Connect",
  },
  "/contact": {
    href: "/",
    heading: "Explore My Journey",
    description:
      "Go back to the beginning and learn more about my background and work.",
    buttonLabel: "Back to Home",
  },
};

const pageNames: Record<MainRoute, string> = Object.fromEntries(
  navLinks.map((link) => [link.href, link.label]),
) as Record<MainRoute, string>;

/**
 * "Next page" panel shown at the bottom of each main page, just above the
 * footer. Pass the route of the page it sits on.
 */
export default function NextPageNavigation({ current }: { current: MainRoute }) {
  const next = nextPages[current];
  const step = navLinks.findIndex((link) => link.href === next.href) + 1;

  return (
    <nav aria-label="Next page" className="container-page mt-20">
      <div className="relative overflow-hidden rounded-[28px] border border-line bg-beige/60 px-6 py-8 sm:px-10 sm:py-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rotate-12 rounded-[44px] border border-mist-deep/70"
        />

        <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="min-w-0 max-w-xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-burgundy">
              Next Page
              <span aria-hidden="true" className="h-px w-10 bg-burgundy/50" />
              <span className="font-serif text-sm normal-case italic tracking-normal text-ink-muted">
                {String(step).padStart(2, "0")} / {String(navLinks.length).padStart(2, "0")}
              </span>
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-navy sm:text-4xl">
              {next.heading}
            </h2>
            <p className="mt-2 text-base leading-7 text-ink">{next.description}</p>
          </div>

          <Link
            href={next.href}
            aria-label={`${next.buttonLabel} — go to the ${pageNames[next.href]} page`}
            className="group inline-flex shrink-0 items-center justify-center gap-3 self-stretch rounded-full bg-burgundy px-7 py-4 font-medium text-white shadow-sm shadow-burgundy/20 transition-colors duration-200 hover:bg-burgundy-dark sm:self-start md:self-auto"
          >
            {next.buttonLabel}
            <FiArrowRight
              aria-hidden="true"
              className="text-lg transition-transform duration-300 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}
