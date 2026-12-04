"use client";

import { useEffect, useRef, useState } from "react";

export function AnimatedMetric({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const target = Number(match?.[2] ?? 0);
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const hasNumericValue = Boolean(match);
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !hasNumericValue) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setCount(target);
      return;
    }

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        const duration = 1900;
        const start = performance.now();

        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setCount(Math.round(target * eased));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
      },
      { threshold: 0.45 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [hasNumericValue, prefix, suffix, target]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  return (
    <>
      <span ref={ref} aria-hidden="true" className={className}>
        {prefix}
        {count.toLocaleString("en-US")}
        {suffix}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
