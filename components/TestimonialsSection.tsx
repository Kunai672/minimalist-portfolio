"use client";

import { useEffect, useState } from "react";
import type { FocusEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function TestimonialsSection({
  compact = false,
  active = true,
}: {
  compact?: boolean;
  active?: boolean;
}) {
  const { testimonials } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [pointerOver, setPointerOver] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const paused = pointerOver || focusWithin;

  useEffect(() => {
    if (
      !active ||
      paused ||
      testimonials.items.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % testimonials.items.length);
    }, 9000);
    return () => window.clearTimeout(timeout);
  }, [active, activeIndex, paused, testimonials.items.length]);

  if (!testimonials.enabled || testimonials.items.length === 0) {
    return null;
  }

  const current = testimonials.items[activeIndex];
  const interactionProps = {
    onPointerEnter: () => setPointerOver(true),
    onPointerLeave: () => setPointerOver(false),
    onFocusCapture: () => setFocusWithin(true),
    onBlurCapture: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setFocusWithin(false);
      }
    },
  };

  const content = (
    <div
      className={`grid grid-cols-1 items-start gap-8 text-left md:grid-cols-12 ${
        compact
          ? "w-full max-w-7xl md:gap-x-12"
          : "lg:gap-x-16"
      }`}
      {...interactionProps}
    >
      <p className="font-display font-medium text-[var(--fg)] text-3xl leading-snug tracking-tight text-balance md:col-span-5 md:text-4xl">
        {testimonials.heading}
      </p>

      <div className="md:col-span-7 md:pt-2">
        <div className="relative border-b border-[var(--border)]">
          <div className="flex flex-wrap gap-6 pb-4">
            {testimonials.items.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`relative cursor-pointer pb-2 text-sm font-medium ${
                    selected
                      ? "text-[var(--fg)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {item.label}
                  {selected && active && (
                    <span
                      aria-hidden="true"
                      key={item.id}
                      className="testimonial-progress absolute -bottom-px left-0 h-0.5 w-full bg-[var(--fg)]"
                      style={{
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <blockquote
          key={current.id}
          className="animate-quote-enter mt-6 space-y-5"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="text-xl leading-snug tracking-tight text-pretty md:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </p>
          <footer className="flex flex-col gap-0.5 text-sm">
            <span className="font-medium text-[var(--fg)]">
              {current.author}
            </span>
            <span className="text-[var(--muted)]">
              {current.role}, {current.company}
            </span>
          </footer>
        </blockquote>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5">
        <Link
          href="/contact"
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 text-sm text-[var(--pill-fg)] transition-opacity duration-150 hover:opacity-85"
        >
          {portfolioData.cta.buttonLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm underline-offset-4 hover:underline"
        >
          View selected work
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  if (compact) {
    return <div className="mx-auto w-full max-w-7xl">{content}</div>;
  }

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32">
      {content}
    </section>
  );
}
