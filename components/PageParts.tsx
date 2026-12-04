import { Reveal } from "./Reveal";

export function PageTitle({
  children,
  count,
}: {
  children: string;
  count?: number;
}) {
  return (
    <div className="overflow-x-clip px-3 pt-6 md:pt-10">
      <div
        className="text-foreground font-display inline-flex items-start pb-[0.08em] leading-[0.82] tracking-[-0.045em] whitespace-nowrap"
        style={{ fontSize: "18vw" }}
      >
        <h1 className="animate-hero-rise">{children}</h1>
        {count !== undefined && (
          <span
            aria-hidden="true"
            className="text-foreground-soft ml-[0.04em] text-[0.16em] leading-none tracking-normal"
          >
            ({String(count).padStart(2, "0")})
          </span>
        )}
      </div>
    </div>
  );
}

export function PageHero({
  title,
  text,
  children,
  className = "pt-12 pb-12 md:pt-20 md:pb-16",
}: {
  title?: string;
  text: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      {title && (
        <Reveal>
          <h2 className="text-foreground mx-auto max-w-4xl text-[34px] leading-[1.05] tracking-tight text-balance md:text-[clamp(40px,min(7vh,4.4vw),88px)]">
            {title}
          </h2>
        </Reveal>
      )}
      <Reveal delay={80}>
        <p className="text-foreground-muted mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-balance">
          {text}
        </p>
      </Reveal>
      {children}
    </div>
  );
}

export function DarkBanner({
  children,
  className = "aspect-[2/1] md:aspect-[4/1]",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative isolate w-full overflow-hidden rounded-3xl bg-[#0d0e12] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_90%_at_20%_10%,rgba(120,130,255,0.35),transparent),radial-gradient(50%_80%_at_85%_90%,rgba(255,120,160,0.28),transparent),radial-gradient(40%_60%_at_60%_20%,rgba(80,220,200,0.2),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
      {children}
    </div>
  );
}
