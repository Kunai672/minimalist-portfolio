"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { ChevronDown } from "lucide-react";

/**
 * Nelty-style sticky scroll choreography.
 *
 * A tall outer container (~300vh) with a `position: sticky` inner viewport.
 * As the user scrolls through the outer container, scroll progress drives
 * four phases:
 *   Phase A (0–0.25): Hero headline + arched project card fan
 *   Phase B (0.25–0.55): Blur-reveal statement
 *   Phase C (0.55–0.80): Rolling "I craft:" word stack
 *   Phase D (0.80–1.0): Fade out / hand off to next section
 */
export function HomeIntroStage() {
  const { hero, projects } = portfolioData;
  const outerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const prevWordRef = useRef(0);

  // Scroll progress within the outer container → 0..1
  const updateProgress = useCallback(() => {
    if (!outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    const totalScroll = outerRef.current.offsetHeight - window.innerHeight;
    if (totalScroll <= 0) return;
    const scrolled = -rect.top;
    const p = Math.max(0, Math.min(1, scrolled / totalScroll));
    setProgress(p);

    // Drive rolling words from scroll position in Phase C (0.55–0.80)
    if (p >= 0.55 && p <= 0.80) {
      const phaseProgress = (p - 0.55) / 0.25;
      const wordIdx = Math.min(
        Math.floor(phaseProgress * hero.rollingWords.length),
        hero.rollingWords.length - 1
      );
      if (wordIdx !== prevWordRef.current) {
        prevWordRef.current = wordIdx;
        setActiveWordIndex(wordIdx);
      }
    }
  }, [hero.rollingWords.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // Show everything visible, no animation
      const raf = requestAnimationFrame(() => setProgress(0));
      return () => cancelAnimationFrame(raf);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [updateProgress]);

  // Helper: compute opacity for a phase given its start/end range
  const phaseOpacity = (start: number, end: number) => {
    const fadeIn = 0.06;
    const fadeOut = 0.06;
    if (progress < start) return 0;
    if (progress < start + fadeIn)
      return (progress - start) / fadeIn;
    if (progress < end - fadeOut) return 1;
    if (progress < end)
      return 1 - (progress - (end - fadeOut)) / fadeOut;
    return 0;
  };

  // Phase ranges
  const phaseA = phaseOpacity(0, 0.30);
  const phaseB = phaseOpacity(0.25, 0.60);
  const phaseC = phaseOpacity(0.55, 0.85);

  // Blur progress for Phase B (word-by-word reveal)
  const blurProgress =
    progress >= 0.25 && progress <= 0.55
      ? (progress - 0.25) / 0.30
      : progress > 0.55
        ? 1
        : 0;

  // Card fan horizontal shift driven by scroll
  const cardShift = progress * 180;

  const words = hero.blurStatement.split(" ");

  return (
    <section aria-label="Introduction">
      {/* Tall outer scroll container */}
      <div
        ref={outerRef}
        className="relative"
        style={{ height: "300vh" }}
      >
        {/* Sticky inner viewport */}
        <div className="sticky top-14 h-[calc(100vh-3.5rem)] flex items-center justify-center overflow-hidden">
          {/* Phase A: Hero + Arched Project Card Fan */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center transition-none"
            style={{
              opacity: phaseA,
              pointerEvents: phaseA > 0.1 ? "auto" : "none",
            }}
          >
            <div className="text-center px-5 sm:px-8 mb-6 sm:mb-8">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
                {hero.eyebrow}
              </p>
              <h1 className="mx-auto max-w-4xl text-[2.25rem] font-medium tracking-[-0.04em] leading-[1.04] sm:text-[3.5rem] lg:text-[4.5rem]">
                {hero.headline}
              </h1>
              <div className="mt-6 flex flex-col items-center gap-1.5 text-xs text-[var(--muted)] tracking-wide">
                <span>{hero.scrollPrompt}</span>
                <ChevronDown className="h-4 w-4 animate-bounce" />
              </div>
            </div>

            {/* Arched Project Fan Carousel — scroll-driven horizontal shift */}
            <div className="w-full overflow-hidden mt-2 sm:mt-4">
              <div
                className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 sm:gap-4 px-5 sm:px-8 transition-transform duration-100 ease-out will-change-transform"
                style={{
                  transform: `translate3d(${-cardShift * 0.6}px, 0, 0)`,
                }}
              >
                {projects.map((project, idx) => {
                  const center = (projects.length - 1) / 2;
                  const offset = idx - center;
                  const rotateDeg = offset * 2.8;
                  const translateY =
                    Math.abs(offset) * Math.abs(offset) * 4.5;

                  return (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="group relative shrink-0 w-40 sm:w-44 md:w-52 lg:w-56 aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border)] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                      style={{
                        transform: `translateY(${translateY}px) rotate(${rotateDeg}deg)`,
                      }}
                    >
                      <ProjectArtwork
                        project={project}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Phase B: Blur-Reveal Statement — pinned center */}
          <div
            className="absolute inset-0 flex items-center justify-center px-5 sm:px-8 transition-none"
            style={{
              opacity: phaseB,
              pointerEvents: phaseB > 0.1 ? "auto" : "none",
            }}
          >
            <p className="max-w-4xl text-center text-[1.5rem] font-medium tracking-[-0.03em] leading-[1.25] sm:text-[2.25rem] md:text-[3rem]">
              {words.map((word, idx) => {
                const wordThreshold = idx / words.length;
                const active = blurProgress >= wordThreshold;
                return (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block mr-[0.26em] transition-all duration-400"
                    style={{
                      opacity: active ? 1 : 0.12,
                      filter: active ? "blur(0px)" : "blur(6px)",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>

          {/* Phase C: Rolling Slot-Machine Word Stack — pinned center */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-5 sm:px-8 transition-none"
            style={{
              opacity: phaseC,
              pointerEvents: phaseC > 0.1 ? "auto" : "none",
            }}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
              {hero.rollingPrefix}
            </p>
            <div className="relative h-16 sm:h-24 md:h-28 w-full max-w-3xl overflow-hidden">
              {hero.rollingWords.map((word, idx) => {
                const offset = idx - activeWordIndex;
                const isCurrent = idx === activeWordIndex;
                return (
                  <div
                    key={word}
                    aria-hidden={!isCurrent}
                    className="absolute inset-0 flex items-center justify-center text-[2.5rem] font-medium tracking-[-0.04em] sm:text-[3.75rem] md:text-[4.5rem] transition-all duration-600 ease-out"
                    style={{
                      transform: `translateY(${offset * 100}%)`,
                      opacity: isCurrent ? 1 : 0,
                    }}
                  >
                    {word}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
