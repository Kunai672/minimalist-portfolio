import type { Project } from "@/data/portfolio";

interface ProjectArtworkProps {
  project: Project;
  className?: string;
  showLabels?: boolean;
  large?: boolean;
}

export function ProjectArtwork({
  project,
  className = "",
  showLabels = true,
  large = false,
}: ProjectArtworkProps) {
  const { accentBg, accentFg, pattern, title, category, year } = project;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: accentBg, color: accentFg }}
    >
      {/* Subtle architectural / editorial SVG composition */}
      <svg
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {pattern === "orb" && (
          <>
            <circle cx="200" cy="230" r="130" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="230" r="85" stroke="currentColor" strokeWidth="1" />
            <line x1="40" y1="230" x2="360" y2="230" stroke="currentColor" strokeWidth="1" />
            <line x1="200" y1="60" x2="200" y2="400" stroke="currentColor" strokeWidth="1" />
          </>
        )}
        {pattern === "arch" && (
          <>
            <path
              d="M90 440V210C90 149.249 139.249 100 200 100C260.751 100 310 149.249 310 210V440"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M135 440V220C135 184.101 164.101 155 200 155C235.899 155 265 184.101 265 220V440"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line x1="60" y1="440" x2="340" y2="440" stroke="currentColor" strokeWidth="1" />
          </>
        )}
        {pattern === "grid" && (
          <>
            {[80, 140, 200, 260, 320].map((x) => (
              <line key={x} x1={x} y1="50" x2={x} y2="450" stroke="currentColor" strokeWidth="0.75" />
            ))}
            {[100, 170, 240, 310, 380].map((y) => (
              <line key={y} x1="40" y1={y} x2="360" y2={y} stroke="currentColor" strokeWidth="0.75" />
            ))}
            <rect x="140" y="170" width="120" height="140" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
        {pattern === "lines" && (
          <>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line
                key={i}
                x1="40"
                y1={110 + i * 42}
                x2={i % 2 === 0 ? "360" : "280"}
                y2={110 + i * 42}
                stroke="currentColor"
                strokeWidth={i === 2 ? "2" : "0.9"}
              />
            ))}
          </>
        )}
        {pattern === "frame" && (
          <>
            <rect x="56" y="76" width="288" height="348" stroke="currentColor" strokeWidth="1" />
            <rect x="96" y="116" width="208" height="268" stroke="currentColor" strokeWidth="1" />
            <line x1="56" y1="76" x2="344" y2="424" stroke="currentColor" strokeWidth="0.75" />
          </>
        )}
        {pattern === "split" && (
          <>
            <line x1="200" y1="40" x2="200" y2="460" stroke="currentColor" strokeWidth="1" />
            <path d="M50 320 L140 240 L200 270 L275 180 L350 210" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="275" cy="180" r="5" fill="currentColor" />
          </>
        )}
      </svg>

      {!showLabels && (
        <svg
          viewBox="0 0 300 200"
          fill="currentColor"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio={large ? "xMidYMid meet" : "xMidYMid slice"}
          aria-hidden="true"
        >
          {large && (
            <rect x="6" y="6" width="288" height="188" rx="8" opacity="0.08" />
          )}
          <rect x="18" y="16" width="34" height="6" rx="3" opacity="0.9" />
          <rect x="188" y="17" width="20" height="4" rx="2" opacity="0.4" />
          <rect x="216" y="17" width="20" height="4" rx="2" opacity="0.4" />
          <rect x="244" y="14" width="38" height="10" rx="5" opacity="0.9" />
          {large ? (
            <text
              x="18"
              y="84"
              fontSize="17"
              fontWeight="600"
              letterSpacing="-0.6"
              style={{ fontFamily: "var(--font-manrope), sans-serif" }}
            >
              {title}
            </text>
          ) : (
            <>
              <rect x="18" y="64" width="150" height="14" rx="3" opacity="0.9" />
              <rect x="18" y="86" width="110" height="14" rx="3" opacity="0.9" />
            </>
          )}
          <rect x="18" y="112" width="130" height="4" rx="2" opacity="0.4" />
          <rect x="18" y="122" width="96" height="4" rx="2" opacity="0.4" />
          <rect x="18" y="140" width="46" height="14" rx="7" opacity="0.9" />
          <rect x="196" y="56" width="86" height="104" rx="6" opacity="0.14" />
          <rect x="204" y="64" width="70" height="40" rx="4" opacity="0.2" />
          <rect x="204" y="112" width="48" height="5" rx="2.5" opacity="0.35" />
          <rect x="204" y="123" width="62" height="5" rx="2.5" opacity="0.2" />
        </svg>
      )}

      {showLabels && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] opacity-70">
            <span>{category}</span>
            <span className="tabular-nums">{year}</span>
          </div>
          <div>
            <p className="text-lg font-medium tracking-tight leading-snug">
              {title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
