"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { TestimonialsSection } from "./TestimonialsSection";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const between = (value: number, start: number, end: number) =>
  clamp((value - start) / (end - start), 0, 1);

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
  const orbitCount = 28;
  const orbitProjects = Array.from(
    { length: orbitCount },
    (_, index) => projects[index % projects.length]
  );
  const orbitRef = useRef<HTMLDivElement>(null);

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
    let frame = 0;
    let orbitFrame = 0;
    let orbitScale = 1;
    const startedAt = performance.now();
    const spinOrbit = (now: number) => {
      if (orbitRef.current) {
        const angle = ((now - startedAt) / 1000) * 1.6;
        orbitRef.current.style.transform = `rotate(${angle}deg) scale(${orbitScale})`;
      }
      orbitFrame = requestAnimationFrame(spinOrbit);
    };
    orbitFrame = requestAnimationFrame(spinOrbit);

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
      orbitScale = 1 + 1.6 * between(progress, 0.35, 1.05);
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
      showLayer(
        testimonialsRef.current,
        between(progress, 4.55, 4.78)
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

      const shouldActivateTestimonials = progress >= 4.55;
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
      cancelAnimationFrame(orbitFrame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [hero.rollingWords.length, statementWords.length]);

  return (
    <section
      ref={stageRef}
      aria-label="Introduction"
      className="relative h-[calc(250vh-3.5rem)]"
    >
      <a
        href="#apres-hero"
        className="focus:bg-foreground focus:text-background sr-only focus:not-sr-only focus:absolute focus:top-24 focus:left-1/2 focus:z-50 focus:-translate-x-1/2 focus:rounded-full focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip intro
      </a>
      <div className="sticky top-0 h-screen">
        <div className="bg-background absolute inset-0 overflow-hidden">
          <div
            ref={projectsRef}
            className="absolute inset-0 [--card-w:8rem] [--radius:40rem] md:[--card-w:13rem] md:[--radius:70rem]"
          >
            <div className="absolute top-[63%] left-1/2 -translate-x-1/2 md:top-[48%]">
              <div
                ref={orbitRef}
                className="grid [transform-origin:50%_var(--radius)]"
              >
                {orbitProjects.map((project, index) => (
                  <div
                    key={`${project.slug}-${index}`}
                    className="pointer-events-none [grid-area:1/1] [transform-origin:50%_var(--radius)]"
                    style={{
                      transform: `rotate(${(360 / orbitCount) * index}deg)`,
                    }}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={project.client}
                      aria-hidden={index >= projects.length}
                      tabIndex={index >= projects.length ? -1 : 0}
                      className="group pointer-events-auto block w-[var(--card-w)] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                    >
                      <div className="relative overflow-hidden rounded-[10px] shadow-[0_6px_20px_rgba(27,27,28,0.08)]">
                        <ProjectArtwork
                          project={project}
                          showLabels={false}
                          className="aspect-[3/2] w-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-focus-visible:opacity-100">
                          <span className="block text-center text-[14px] leading-tight">
                            {project.client}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={heroRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
          >
            <div className="-translate-y-[9vh] md:-translate-y-[21vh]">
              <div className="max-w-sm text-center sm:max-w-5xl">
                <p className="animate-hero-rise text-foreground-soft mb-5 text-lg motion-reduce:animate-none md:text-xl">
                  {hero.eyebrow}
                </p>
                <p className="text-foreground font-display text-[34px] leading-[1.05] tracking-tight sm:text-5xl md:text-[clamp(40px,min(7vh,4.4vw),88px)]">
                  {hero.headline
                    .split(/(?<=[.!?])\s+/)
                    .map((line, index) => (
                      <span
                        key={line}
                        className="animate-hero-rise block text-balance motion-reduce:animate-none"
                        style={{ animationDelay: `${50 * (index + 1)}ms` }}
                      >
                        {line}
                      </span>
                    ))}
                </p>
                <p
                  className="animate-hero-rise text-foreground-soft mt-10 text-[16px] motion-reduce:animate-none"
                  style={{ animationDelay: "150ms" }}
                >
                  {hero.scrollPrompt}
                </p>
              </div>
            </div>
          </div>

          <div
            ref={statementRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0"
          >
            <h1 className="text-foreground w-full max-w-[1200px] text-center text-2xl leading-[1.2] tracking-tight md:text-4xl">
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
            </h1>
          </div>

          <div
            ref={craftRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0"
          >
            <div className="w-full max-w-[1200px] text-center">
              <p className="text-foreground text-xl leading-snug tracking-tight md:text-2xl">
                {hero.rollingPrefix}
              </p>
              <div className="text-foreground font-display relative mt-6 h-[1.2em] overflow-hidden text-4xl tracking-tight md:text-5xl">
                {hero.rollingWords.map((word, index) => (
                  <span
                    key={word}
                    data-word-slot
                    className="absolute inset-x-0 top-0 leading-[1.2]"
                    style={{
                      transform: index === 0 ? undefined : "translateY(110%)",
                      opacity: index === 0 ? 1 : 0,
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={testimonialsRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 opacity-0"
          >
            <TestimonialsSection active={testimonialActive} />
          </div>
        </div>
      </div>
    </section>
  );
}
