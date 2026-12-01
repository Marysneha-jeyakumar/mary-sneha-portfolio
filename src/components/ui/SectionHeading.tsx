import type { ReactNode } from "react";
import { Eyebrow } from "./PageHeader";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  /** Optional element aligned to the right (e.g. a "View all" link). */
  aside?: ReactNode;
  className?: string;
};

/** h2 heading block used for sections inside a page. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  aside,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-end ${className}`}
    >
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className="mt-4 font-serif text-[2.1rem] font-medium leading-[1.1] tracking-[-0.02em] text-navy sm:text-[2.7rem]"
        >
          {title}
        </h2>
        {intro ? (
          <div className="mt-4 text-base leading-7 text-ink sm:text-lg sm:leading-8">{intro}</div>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
