"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { TestimonialsSection } from "./TestimonialsSection";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const between = (value: number, start: number, end: number) => {
  const progress = clamp((value - start) / (end - start), 0, 1);
  return progress * progress * (3 - 2 * progress);
};

export function HomeIntroStage() {
  const { hero, projects } = portfolioData;
  const stageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const craftRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const activeTestimonialRef = useRef(false);
  const [testimonialActive, setTestimonialActive] = useState(false);
  const statementWords = hero.blurStatement.split(" ");
  const orbitProjects = [...projects, ...projects];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const words = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-scroll-word]")
    );
    const slots = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-word-slot]")
    );
    const orbitCards = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-orbit-card]")
    );
    let frame = 0;

    const showLayer = (
      element: HTMLElement | null,
      opacity: number,
      y = 0
    ) => {
      if (!element) return;
      const visible = opacity > 0.05;
      element.style.opacity = String(opacity);
      element.style.transform = `translate3d(0, ${y}px, 0)`;
      element.style.pointerEvents = visible ? "auto" : "none";
      element.setAttribute("aria-hidden", String(!visible));
      element.inert = !visible;
    };

    const renderProgress = () => {
      frame = 0;
      const scrollRange = stage.offsetHeight - window.innerHeight;
      const progress =
        scrollRange > 0
          ? clamp(-stage.getBoundingClientRect().top / scrollRange, 0, 1) * 5
          : 0;

      const heroFade = between(progress, 0.3, 0.6);
      const orbitOpacity = 1 - between(progress, 0.3, 0.7);
      const orbitScale = 1 + 1.15 * between(progress, 0.35, 1.05);
      const isCompact = window.innerWidth < 1025;
      const orbitPath = isCompact
        ? `ellipse(${76 * orbitScale}% ${32 * orbitScale}% at 50% 100%)`
        : `ellipse(${43 * orbitScale}% ${37 * orbitScale}% at 50% 100%)`;
      showLayer(heroRef.current, 1 - heroFade, -30 * heroFade);
      showLayer(
        statementRef.current,
        between(progress, 0.4, 0.7) * (1 - between(progress, 2.72, 2.92))
      );
      showLayer(
        craftRef.current,
        between(progress, 2.92, 3.12) *
          (1 - between(progress, 4.35, 4.55))
      );
      showLayer(
        projectsRef.current,
        orbitOpacity,
        18 * (1 - orbitOpacity)
      );
      orbitCards.forEach((card) => {
        card.style.setProperty("offset-path", orbitPath);
      });
      showLayer(
        testimonialsRef.current,
        between(progress, 4.55, 4.78) * (1 - between(progress, 4.9, 5))
      );

      words.forEach((word, index) => {
        const start = 0.6 + (index / words.length) * 1.75;
        const reveal = between(progress, start, start + 0.25);
        word.style.opacity = String(reveal);
        word.style.filter =
          reveal >= 1 ? "" : `blur(${(1 - reveal) * 6}px)`;
      });

      const slotProgress =
        between(progress, 3.05, 4.25) * Math.max(0, slots.length - 1);
      slots.forEach((slot, index) => {
        const offset = index - slotProgress;
        slot.style.transform = `translateY(${clamp(offset * 110, -110, 110)}%)`;
        const opacity = 1 - Math.min(1, Math.abs(offset));
        slot.style.opacity = String(opacity);
        slot.setAttribute("aria-hidden", String(opacity <= 0.05));
      });

      const shouldActivateTestimonials = progress >= 4.55 && progress < 5;
      if (shouldActivateTestimonials !== activeTestimonialRef.current) {
        activeTestimonialRef.current = shouldActivateTestimonials;
        setTestimonialActive(shouldActivateTestimonials);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(renderProgress);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [hero.rollingWords.length, statementWords.length]);

  return (
    <>
      <section
        ref={stageRef}
        aria-label="Introduction"
        className="scroll-driven-stage relative h-[calc(300vh-3.5rem)]"
      >
        <a
          href="#capabilities"
          className="focus:bg-[var(--fg)] focus:text-[var(--bg)] sr-only focus:not-sr-only focus:absolute focus:left-1/2 focus:top-20 focus:z-50 focus:-translate-x-1/2 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip intro
        </a>
        <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-hidden">
          <div className="relative h-full">
            <div
              ref={projectsRef}
              className="pointer-events-none absolute inset-0"
              aria-hidden="false"
            >
              <div className="hero-orbit absolute inset-0">
                {orbitProjects.map((project, index) => {
                  const isDuplicate = index >= projects.length;

                  return (
                    <Link
                      key={`${project.slug}-${index}`}
                      href={`/work/${project.slug}`}
                      aria-label={`View ${project.client} project`}
                      aria-hidden={isDuplicate}
                      tabIndex={isDuplicate ? -1 : 0}
                      data-orbit-card
                      className="hero-orbit-card group absolute left-0 top-0 block w-[clamp(4.5rem,12vw,10.5rem)] transition-transform duration-300 ease-out active:scale-[0.97]"
                      style={{
                        animationDelay: `${(-90 * index) / orbitProjects.length}s`,
                      }}
                    >
                      <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] shadow-[0_6px_20px_rgba(27,27,28,0.12)]">
                        <ProjectArtwork
                          project={project}
                          showLabels={false}
                          className="h-full w-full"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/40 px-3 text-center text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                        >
                          {project.client}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div
              ref={heroRef}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-5"
              aria-hidden="false"
            >
              <div className="-translate-y-[15vh] w-full max-w-[1080px] min-w-0 text-center md:-translate-y-[19vh]">
                <p className="animate-hero-rise mb-5 text-base text-[var(--muted)] md:text-lg">
                  {hero.eyebrow}
                </p>
                <h1 className="w-full font-display font-medium text-[var(--fg)] text-[clamp(1.875rem,7vw,2.5rem)] leading-[1.04] tracking-[-0.05em] sm:text-5xl md:text-[clamp(2.6rem,4vw,3.4rem)]">
                  {hero.headline
                    .split(/(?<=[.!?])\s+/)
                    .map((line, index) => (
                      <span
                        key={line}
                        className="animate-hero-rise block text-balance"
                        style={{ animationDelay: `${50 * (index + 1)}ms` }}
                      >
                        {line}
                      </span>
                    ))}
                </h1>
                <p
                  className="animate-hero-rise mt-8 text-sm text-[var(--muted)]"
                  style={{ animationDelay: "180ms" }}
                >
                  {hero.scrollPrompt}
                </p>
              </div>
            </div>

            <div
              ref={statementRef}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 opacity-0"
              aria-hidden="true"
            >
              <p className="max-w-5xl text-center text-2xl font-medium leading-[1.2] tracking-[-0.035em] sm:text-4xl md:text-5xl">
                {statementWords.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    data-scroll-word
                    className="mr-[0.25em] inline-block"
                    style={{ opacity: 0.12, filter: "blur(6px)" }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>

            <div
              ref={craftRef}
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center opacity-0"
              aria-hidden="true"
            >
              <p className="mb-4 text-xl leading-snug tracking-tight text-[var(--muted)] md:text-2xl">
                {hero.rollingPrefix}
              </p>
              <div className="relative h-14 w-full max-w-5xl overflow-hidden text-4xl font-medium tracking-[-0.04em] sm:h-16 sm:text-5xl md:h-20 md:text-6xl">
                {hero.rollingWords.map((word, index) => (
                  <span
                    key={word}
                    data-word-slot
                    aria-hidden={index !== 0}
                    className="absolute inset-x-0 top-0 leading-[1.2]"
                    style={{
                      transform: index === 0 ? "translateY(0)" : "translateY(110%)",
                      opacity: index === 0 ? 1 : 0,
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            <div
              ref={testimonialsRef}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-5 opacity-0"
              aria-hidden="true"
            >
              <TestimonialsSection compact active={testimonialActive} />
            </div>
          </div>
        </div>
      </section>

      <section className="static-stage mx-auto max-w-[1440px] space-y-16 px-5 py-20 sm:px-8">
        <div className="max-w-5xl">
          <p className="mb-5 text-lg text-[var(--muted)]">{hero.eyebrow}</p>
          <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] tracking-[-0.055em]">
            {hero.headline}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {hero.blurStatement}
          </p>
          <p className="mt-6 text-lg font-medium">
            {hero.rollingPrefix} {hero.rollingWords.join(" · ")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block"
            >
              <div className="overflow-hidden rounded-[10px]">
                <ProjectArtwork
                  project={project}
                  showLabels={false}
                  className="aspect-[3/2] w-full"
                />
              </div>
              <p className="mt-4 flex items-center justify-between text-sm font-medium">
                {project.title}
                <ArrowUpRight className="h-4 w-4" />
              </p>
            </Link>
          ))}
        </div>

        <TestimonialsSection active={false} />
      </section>
    </>
  );
}
