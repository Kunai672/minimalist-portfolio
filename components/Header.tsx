"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [timeStr, setTimeStr] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenuVisible(false);
    // Wait for exit animation before unmounting
    setTimeout(() => setMenuOpen(false), 220);
  }, []);

  const openMenu = useCallback(() => {
    setMenuOpen(true);
    // Trigger entrance animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setMenuVisible(true));
    });
  }, []);

  // Live city clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: portfolioData.profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(formatted);
      } catch {
        setTimeStr("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Scroll listener for wordmark -> "/" morph + header border
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, closeMenu]);

  // Close menu on route change
  const prevPathname = useRef(pathname);
  useEffect(() => {
    if (prevPathname.current !== pathname && menuOpen) {
      closeMenu();
    }
    prevPathname.current = pathname;
  }, [pathname, menuOpen, closeMenu]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-14 transition-all duration-300 bg-[var(--bg)]/85 backdrop-blur-md ${
        scrolled
          ? "border-b border-[var(--border)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
        {/* Left: Wordmark morphing to "/" on scroll */}
        <Link
          href="/"
          aria-label={`${portfolioData.profile.name} — Home`}
          className="relative flex h-8 items-center text-[17px] font-semibold tracking-[-0.03em] text-[var(--fg)]"
        >
          <span
            className={`transition-all duration-300 ${
              scrolled
                ? "pointer-events-none -translate-y-1 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            {portfolioData.profile.wordmark}
          </span>
          <span
            aria-hidden={!scrolled}
            className={`absolute left-0 flex h-7 w-7 items-center justify-center text-xl font-medium transition-all duration-300 ${
              scrolled
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-1 opacity-0"
            }`}
          >
            /
          </span>
        </Link>

        {/* Right: Clock, Contact pill, Theme toggle, Menu */}
        <div ref={menuRef} className="relative flex items-center gap-2.5 sm:gap-3">
          {timeStr && (
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-[var(--muted)] tabular-nums tracking-tight mr-2">
              <span>{portfolioData.profile.location}</span>
              <span aria-hidden="true">·</span>
              <span>{timeStr}</span>
            </span>
          )}

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--pill-bg)] px-4 py-1.5 text-xs font-medium text-[var(--pill-fg)] transition-opacity hover:opacity-85"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] transition-colors hover:bg-[var(--fg)]/5 cursor-pointer"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-[var(--border)] px-3.5 text-xs font-medium text-[var(--fg)] transition-colors hover:bg-[var(--fg)]/5 cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <span
                className="grid grid-cols-2 gap-[2.5px]"
                aria-hidden="true"
              >
                <span className="h-1 w-1 rounded-full bg-current" />
                <span className="h-1 w-1 rounded-full bg-current" />
                <span className="h-1 w-1 rounded-full bg-current" />
                <span className="h-1 w-1 rounded-full bg-current" />
              </span>
            )}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>

          {/* Floating Dark Menu Card with entrance/exit animation */}
          {menuOpen && (
            <nav
              aria-label="Primary navigation"
              className={`absolute right-0 top-11 w-72 sm:w-80 rounded-2xl bg-[var(--menu-bg)] p-6 text-[var(--menu-fg)] shadow-2xl ring-1 ring-white/10 transition-all duration-200 ease-out origin-top-right ${
                menuVisible
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-[0.92] -translate-y-1"
              }`}
            >
              <ul className="space-y-2.5 border-b border-white/10 pb-5">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex items-center justify-between text-2xl font-medium tracking-tight transition-opacity hover:opacity-70 ${
                          isActive ? "opacity-100" : "opacity-85"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-5">
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--menu-muted)]">
                  Resources
                </p>
                <ul className="space-y-2 text-sm">
                  {portfolioData.profile.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--menu-fg)]/85 transition-opacity hover:opacity-100"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    </li>
                  ))}
                  <li className="pt-1">
                    <a
                      href={`mailto:${portfolioData.profile.email}`}
                      className="text-[var(--menu-muted)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
                    >
                      {portfolioData.profile.email}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
