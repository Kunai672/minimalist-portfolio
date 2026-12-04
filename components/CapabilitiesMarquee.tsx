import { portfolioData } from "@/data/portfolio";

export function CapabilitiesMarquee() {
  const items = portfolioData.capabilitiesMarquee;

  return (
    <section
      aria-label="Core capabilities and stack"
      className="border-y border-[var(--border)] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 mb-7">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
          Core capabilities &amp; stack
        </p>
      </div>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center pr-6">
              {items.map((item, idx) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center whitespace-nowrap"
                >
                  <span className="text-lg sm:text-xl font-medium tracking-tight text-[var(--fg)]/75">
                    {item}
                  </span>
                  {idx < items.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-6 sm:mx-8 h-1 w-1 rounded-full bg-[var(--muted)]/50 shrink-0"
                    />
                  )}
                  {idx === items.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mx-6 sm:mx-8 h-1 w-1 rounded-full bg-[var(--muted)]/50 shrink-0"
                    />
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
