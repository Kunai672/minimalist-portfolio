"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function TestimonialsSection() {
  const { testimonials } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const CYCLE_DURATION = 6000; // ms

  // Animated progress bar + auto-cycle
  useEffect(() => {
    if (!testimonials.enabled || testimonials.items.length <= 1) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      // Still auto-cycle, just without animation
      const id = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.items.length);
      }, CYCLE_DURATION);
      return () => clearInterval(id);
    }

    startTimeRef.current = performance.now();

    function tick(now: number) {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(elapsed / CYCLE_DURATION, 1);
      progressRef.current = pct;
      setProgress(pct);

      if (pct >= 1) {
        // Advance to next testimonial
        setActiveIndex((prev) => (prev + 1) % testimonials.items.length);
        startTimeRef.current = now;
        progressRef.current = 0;
        setProgress(0);
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [testimonials.enabled, testimonials.items.length, activeIndex]);

  const handleTabClick = useCallback((idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
    requestAnimationFrame(() => {
      startTimeRef.current = performance.now();
    });
  }, []);

  if (!testimonials.enabled || testimonials.items.length === 0) {
    return null;
  }

  const current = testimonials.items[activeIndex];

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-[2rem] font-medium tracking-[-0.035em] leading-[1.08] sm:text-[3.25rem]">
            {testimonials.heading}
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
            >
              <span>{portfolioData.cta.buttonLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm">
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-[var(--fg)] underline decoration-[var(--border)] underline-offset-4 transition-opacity hover:opacity-70"
            >
              <span>View selected work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-[var(--muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
            >
              <span>About my approach</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Tabbed Quotes with animated progress bar */}
        <div className="lg:col-span-7 space-y-10">
          <div className="relative border-b border-[var(--border)]">
            <div className="flex flex-wrap gap-6 pb-4">
              {testimonials.items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTabClick(idx)}
                    className={`relative pb-2 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "text-[var(--fg)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {item.label}
                    {/* Animated progress underline */}
                    {isActive && (
                      <span
                        className="absolute left-0 -bottom-[1px] h-[2px] bg-[var(--fg)] transition-none"
                        style={{ width: `${progress * 100}%` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <blockquote className="space-y-6">
            <p className="text-xl font-normal tracking-[-0.02em] leading-[1.35] sm:text-2xl md:text-[1.75rem]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="text-sm text-[var(--muted)]">
              <span className="font-medium text-[var(--fg)]">
                {current.author}
              </span>{" "}
              · {current.role}, {current.company}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
