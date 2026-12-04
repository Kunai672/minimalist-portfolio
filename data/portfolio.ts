export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  accentBg: string;
  accentFg: string;
  pattern: "arch" | "grid" | "orb" | "lines" | "frame" | "split";
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  outcome: string;
  liveUrl?: string;
}

export interface Testimonial {
  id: string;
  label: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface ApproachItem {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface KpiMetric {
  value: string;
  caption: string;
  linkSlug?: string;
}

export const portfolioData = {
  profile: {
    name: "Alex Mercer",
    wordmark: "mercer",
    role: "Independent Design Engineer",
    location: "New York",
    timezone: "America/New_York",
    locationFull: "New York, NY",
    availability: "Available for select Q1 projects",
    email: "hello@alexmercer.dev",
    tagline: "Independent by choice. Intentional by design.",
    bio: [
      "I'm a design engineer bridging Swiss editorial restraint with modern web architecture. Over the past six years, I've partnered with founders, studios, and product teams to ship interfaces that feel effortless, fast, and unmistakable.",
      "Every engagement combines brand clarity, systems thinking, and production-grade Next.js engineering—built without bloat, templates, or short-lived trends.",
    ],
    socials: [
      { label: "GitHub", href: "https://github.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "X / Twitter", href: "https://x.com" },
    ],
  },

  hero: {
    eyebrow: "Independent design engineer",
    headline: "Thoughtful digital experiences, built to last.",
    scrollPrompt: "Scroll to explore",
    blurStatement:
      "I bring design and engineering together to turn complex ideas into clear products, distinctive identities, and memorable web experiences.",
    rollingPrefix: "I work across:",
    rollingWords: ["Digital Products", "Distinctive Brands", "Creative Development"],
  },

  projects: [
    {
      slug: "kinetik-studio",
      title: "Kinetik Audio",
      client: "Kinetik Acoustics",
      category: "E-Commerce & Brand",
      year: "2025",
      summary:
        "A tactile, ultra-fast storefront and spatial product configurator for bespoke studio monitors.",
      role: "Lead Design Engineer",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Lenis", "Stripe"],
      accentBg: "#1F2421",
      accentFg: "#F4F5F0",
      pattern: "orb",
      metrics: [
        { label: "Conversion Lift", value: "+148%" },
        { label: "Lighthouse Score", value: "100/100" },
        { label: "Time to Interactive", value: "0.7s" },
      ],
      challenge:
        "Kinetik's legacy storefront buried its hardware craftsmanship under slow, cluttered templates, causing high cart abandonment on mobile.",
      solution:
        "Designed a monochrome editorial flagship with a custom 60fps acoustic finish selector, instant page transitions, and zero-layout-shift media loading.",
      outcome:
        "Conversion rate more than doubled within 60 days of launch, while organic product-page dwell time increased by 2.4×.",
      liveUrl: "https://example.com",
    },
    {
      slug: "atelier-monolith",
      title: "Atelier Monolith",
      client: "Monolith Architecture",
      category: "Digital Flagship",
      year: "2025",
      summary:
        "Minimalist architectural monograph and interactive project index for a Zurich-based practice.",
      role: "Design & Frontend",
      stack: ["Next.js", "Motion", "MDX", "CSS Grid"],
      accentBg: "#D8D3C8",
      accentFg: "#171717",
      pattern: "arch",
      metrics: [
        { label: "Press Features", value: "14+" },
        { label: "Inquiry Volume", value: "3.2×" },
        { label: "Avg. Session", value: "4m 12s" },
      ],
      challenge:
        "Translate heavy print monographs into a lightweight digital archive without losing typographic tension or spatial calm.",
      solution:
        "Built a strict 12-column Swiss grid with hairline dividers, progressive blur-to-sharp imagery, and keyboard-navigable project dossiers.",
      outcome:
        "Featured on Awwwards and SiteInspire, directly driving three international museum commissions in the first quarter.",
      liveUrl: "https://example.com",
    },
    {
      slug: "verge-analytics",
      title: "Verge OS",
      client: "Verge Labs",
      category: "Product & Design System",
      year: "2024",
      summary:
        "End-to-end design system and real-time telemetry workspace for distributed engineering teams.",
      role: "Staff Design Engineer",
      stack: ["React", "TypeScript", "Radix UI", "Tailwind CSS"],
      accentBg: "#141B29",
      accentFg: "#E8EEF5",
      pattern: "grid",
      metrics: [
        { label: "UI Components", value: "64" },
        { label: "Dev Velocity", value: "2.8×" },
        { label: "Accessibility", value: "WCAG AA" },
      ],
      challenge:
        "Four product squads were shipping inconsistent tables, modals, and data visualizations, slowing down every release.",
      solution:
        "Architected a token-driven component library with strict keyboard semantics, tabular numerals, and dark/light parity.",
      outcome:
        "Adopted across 100% of Verge's web surfaces, cutting front-end PR review cycles in half.",
    },
    {
      slug: "solstice-editorial",
      title: "Solstice Journal",
      client: "Solstice Press",
      category: "Publishing Platform",
      year: "2024",
      summary:
        "Long-form digital magazine with adaptive reading modes, footnote popovers, and audio essays.",
      role: "Solo Designer & Developer",
      stack: ["Next.js", "Sanity CMS", "Web Audio API"],
      accentBg: "#33261E",
      accentFg: "#FAF4EE",
      pattern: "lines",
      metrics: [
        { label: "Subscriber Growth", value: "+84%" },
        { label: "Read Completion", value: "76%" },
        { label: "Page Weight", value: "<180KB" },
      ],
      challenge:
        "Long-form readers on mobile were dropping off due to intrusive ads, cramped line lengths, and sluggish navigation.",
      solution:
        "Engineered a distraction-free reading canvas with optical typography scaling, persistent audio playback, and instant article prefetching.",
      outcome:
        "Reader completion rates jumped from 41% to 76%, turning Solstice's free tier into a profitable membership.",
    },
    {
      slug: "forma-type",
      title: "Forma Foundry",
      client: "Forma Type",
      category: "Interactive Type Tester",
      year: "2024",
      summary:
        "Real-time variable font playground and licensing checkout for an independent type foundry.",
      role: "Design Engineer",
      stack: ["Next.js", "Variable Fonts", "Canvas", "Stripe"],
      accentBg: "#E3E5E0",
      accentFg: "#141414",
      pattern: "frame",
      metrics: [
        { label: "License Sales", value: "+210%" },
        { label: "Trial Downloads", value: "12K+" },
        { label: "Frame Rate", value: "60fps" },
      ],
      challenge:
        "Designers needed to test OpenType features, weight axes, and optical sizes live before committing to a commercial license.",
      solution:
        "Built a custom specimen canvas with zero-latency axis sliders, live glyph inspection, and a 2-step seat calculator.",
      outcome:
        "Doubled direct-to-designer license revenue in the first 90 days post-launch.",
    },
    {
      slug: "nord-climate",
      title: "Nord Grid",
      client: "Nord Energy",
      category: "Data Visualization",
      year: "2023",
      summary:
        "Public transparency portal tracking renewable grid capacity across 18 European regions.",
      role: "Lead Frontend Engineer",
      stack: ["React", "D3.js", "TypeScript", "Next.js"],
      accentBg: "#1B2E2B",
      accentFg: "#EAF4F1",
      pattern: "split",
      metrics: [
        { label: "Monthly Visitors", value: "140K" },
        { label: "Data Latency", value: "<1.2s" },
        { label: "Uptime", value: "99.98%" },
      ],
      challenge:
        "Complex megawatt-hour datasets needed to be legible to both policy researchers and everyday citizens.",
      solution:
        "Paired crisp SVG time-series charts with plain-language summaries and URL-synced regional filters.",
      outcome:
        "Cited by three national energy ministries and adopted as the primary public reporting dashboard.",
    },
  ] satisfies Project[],

  testimonials: {
    enabled: true,
    heading: "Proof in practice.",
    items: [
      {
        id: "verge",
        label: "Verge Labs",
        quote:
          "Alex brought rare clarity to our entire product surface. He thinks like a systems architect and ships with the precision of an editorial designer.",
        author: "Elena Vance",
        role: "VP of Product",
        company: "Verge Labs",
      },
      {
        id: "kinetik",
        label: "Kinetik",
        quote:
          "Our new flagship feels effortless on every device. Conversion jumped immediately, and customers constantly mention how fast the site feels.",
        author: "Marcus Lindqvist",
        role: "Co-Founder",
        company: "Kinetik Acoustics",
      },
      {
        id: "monolith",
        label: "Monolith",
        quote:
          "Few engineers understand negative space, pacing, and typography at this level. Every detail was intentional from first wireframe to production.",
        author: "Soren Halvorsen",
        role: "Principal Architect",
        company: "Monolith",
      },
    ] satisfies Testimonial[],
  },

  capabilitiesMarquee: [
    "Digital Strategy",
    "Brand Identity",
    "Product Design",
    "Art Direction",
    "Creative Development",
    "Design Systems",
    "Motion & Interaction",
    "Next.js Engineering",
  ],

  approach: {
    heading: "Modern tools.\nTimeless craft.",
    items: [
      {
        number: "01",
        title: "Strategy",
        description:
          "Positioning, information architecture, and clear creative direction before a single pixel is placed.",
        details: [
          "Product & brand positioning",
          "User flows & content hierarchy",
          "Technical feasibility & scoping",
        ],
      },
      {
        number: "02",
        title: "Design",
        description:
          "Identities, interfaces, and interaction systems founded on typographic restraint and negative space.",
        details: [
          "Editorial & Swiss grid systems",
          "Component & token architecture",
          "Responsive motion prototypes",
        ],
      },
      {
        number: "03",
        title: "Engineering",
        description:
          "Production-grade Next.js, TypeScript, and fluid motion—measured by speed, accessibility, and real outcomes.",
        details: [
          "Next.js, React & TypeScript",
          "Core Web Vitals optimization",
          "WCAG AA semantic markup",
        ],
      },
    ] satisfies ApproachItem[],
  },

  kpis: {
    heading: "Results, not promises.",
    items: [
      {
        value: "6 yrs",
        caption: "Designing and engineering digital products and brand flagships",
      },
      {
        value: "+148%",
        caption: "Conversion lift for Kinetik Audio within 60 days of relaunch",
        linkSlug: "kinetik-studio",
      },
      {
        value: "100",
        caption: "Lighthouse performance target across every production build",
      },
    ] satisfies KpiMetric[],
  },

  cta: {
    heading: "Let's build what lasts.",
    buttonLabel: "Start a project",
  },
};
