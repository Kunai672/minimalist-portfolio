import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-[var(--border)] pt-16 pb-8">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* 4-Column Directory */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 pb-16">
          {/* Column 1: Identity */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-[var(--fg)]">
              {profile.tagline}
            </p>
            <p className="text-xs text-[var(--muted)]">{profile.locationFull}</p>
            <p className="text-xs text-[var(--muted)]">
              © 2026 {profile.name}
            </p>
          </div>

          {/* Column 2: Site */}
          <div>
            <h3 className="mb-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
              Site
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div>
            <h3 className="mb-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--fg)]/80">
              <li>Design Systems</li>
              <li>Next.js Flagships</li>
              <li>Motion &amp; Interaction</li>
              <li>Product Strategy</li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="mb-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[var(--fg)]/80 underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--fg)]"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Full-Width Wordmark — dramatic, nelty-style */}
        <div className="overflow-hidden py-6 sm:py-10 select-none">
          <p
            aria-hidden="true"
            className="text-center font-semibold tracking-[-0.06em] leading-[0.80] text-[var(--fg)]/10"
            style={{ fontSize: "clamp(5rem, 24vw, 22rem)" }}
          >
            {profile.wordmark}
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>{profile.availability}</span>
          <span>Designed &amp; engineered with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
