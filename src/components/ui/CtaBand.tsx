import type { ReactNode } from "react";

type CtaBandProps = {
  title: ReactNode;
  text: string;
  /** Buttons — use Button with className overrides for the navy background. */
  children: ReactNode;
};

/** Navy call-to-action panel used at the end of pages. */
export default function CtaBand({ title, text, children }: CtaBandProps) {
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-center sm:px-12">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rotate-12 rounded-[48px] border border-white/10"
      />
      <h2 className="relative font-serif text-3xl font-medium text-white sm:text-5xl">{title}</h2>
      <p className="relative mx-auto mt-4 max-w-xl text-white/80">{text}</p>
      <div className="relative mt-8 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
        {children}
      </div>
    </div>
  );
}

/** Classes for a cream button that sits on the navy CTA panel. */
export const ctaPrimaryClasses = "bg-white !text-navy hover:!bg-cream";
