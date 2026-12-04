import Image from "next/image";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";
import {
  ApproachSection,
  ApproachSteps,
  EducationSection,
  ExperienceSection,
  JourneySection,
  WhatIBuild,
} from "@/components/home/HomeSections";
import LegacyHashRedirect from "@/components/home/LegacyHashRedirect";
import { Accent, Badge, Button, CtaBand, ctaPrimaryClasses, Eyebrow, Reveal } from "@/components/ui";
import { siteConfig } from "@/data/site";
import NextPageNavigation from "@/components/layout/NextPageNavigation";

export default function HomePage() {
  return (
    <>
      <LegacyHashRedirect />

      {/* ===== Hero ===== */}
      <section className="container-page grid items-center gap-12 pb-14 pt-8 sm:pt-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:pb-16 lg:pt-8">
        <div className="min-w-0">
          <Eyebrow>{siteConfig.headline}</Eyebrow>

          <h1 className="mt-5 font-serif text-[2.7rem] font-medium leading-[1.03] tracking-[-0.025em] text-navy sm:text-6xl lg:text-[4.4rem]">
            Building practical <Accent>software</Accent>, <Accent>AI</Accent>{" "}
            &amp; <Accent>data</Accent> products
          </h1>

          <p className="mt-6 max-w-[42rem] text-[1.05rem] leading-8 text-ink">
            I&apos;m {siteConfig.fullName}, a third-year Data Science
            undergraduate at SLIIT and an AI Systems Engineer Intern. I work
            across software engineering, data, and applied AI—building
            end-to-end solutions, integrate intelligent models into
            applications, and turn technical experiments into reliable,
            deployable products.
          </p>

          <p className="mt-5 font-serif text-2xl italic text-ink">{siteConfig.tagline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/projects">
              Explore Projects <FiArrowRight aria-hidden="true" />
            </Button>
            <Button href={siteConfig.resume} variant="secondary" newTab className="!border-navy/70">
              <FiDownload aria-hidden="true" /> Download CV
            </Button>
            <Button href="/contact" variant="secondary" className="!border-line-strong">
              Contact Me
            </Button>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[400px] lg:mr-0">
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-6 bottom-10 left-16 rounded-[28px] bg-rose/45 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]"
          />
          <div className="relative overflow-hidden rounded-[28px] border-[6px] border-paper bg-beige shadow-[0_30px_60px_-30px_rgba(20,42,67,0.45)]">
            <Image
              src="/images/profile/profile.jpeg"
              alt={`${siteConfig.name}, portrait`}
              width={960}
              height={1280}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 90vw, 400px"
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-paper/95 px-4 py-3 shadow-lg backdrop-blur sm:-left-6 sm:right-auto">
            <div className="min-w-0">
              <p className="font-serif text-lg font-medium text-navy">{siteConfig.name}</p>
              <p className="flex items-center gap-1.5 text-xs text-ink-muted">
                <FiMapPin aria-hidden="true" className="text-burgundy" />
                {siteConfig.location}
              </p>
            </div>
            <Badge variant="accent">Open to opportunities</Badge>
          </div>
        </div>
      </section>

      <ApproachSteps />
      <WhatIBuild />
      <JourneySection />
      <ExperienceSection />
      <EducationSection />
      <ApproachSection />

      {/* ===== Call to action ===== */}
      <section className="container-page pt-10">
        <Reveal>
          <CtaBand
            title={
              <>
                Let&apos;s build something <em className="italic text-rose">impactful</em>
              </>
            }
            text="Have a project, opportunity, or collaboration in mind? Let's connect and discuss how I can contribute through software, data, and AI."
          >
            <Button href="/projects" className={ctaPrimaryClasses}>
              Explore My Projects <FiArrowRight aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="inverse">
              Get in Touch
            </Button>
            <Button href={siteConfig.resume} variant="inverse" newTab>
              <FiDownload aria-hidden="true" /> Download Resume
            </Button>
          </CtaBand>
        </Reveal>
      </section>

      <NextPageNavigation current="/" />
    </>
  );
}
