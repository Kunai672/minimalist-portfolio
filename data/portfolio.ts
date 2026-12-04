export interface Project {
  slug: string;
  kind: "Websites" | "E-commerce" | "Platforms";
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
    role: "Full-Stack Developer",
    location: "New York",
    timezone: "America/New_York",
    locationFull: "New York, NY",
    availability: "Available for select Q1 projects",
    email: "hello@alexmercer.dev",
    tagline: "Modern tools. Timeless craft.",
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
    eyebrow: "Software developer",
    headline: "Thousands of apps online. Very few are memorable.",
    scrollPrompt: "Scroll to explore",
    blurStatement:
      "Alex builds the websites, web apps and platforms that help ambitious companies grow.",
    rollingPrefix: "I build:",
    rollingWords: ["Websites", "Web apps", "E-commerce", "APIs", "Tooling"],
  },

  projects: [
    {
      slug: "kinetik-studio",
      kind: "E-commerce",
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
      kind: "Websites",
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
      kind: "Platforms",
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
      kind: "Platforms",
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
      kind: "Platforms",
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
      kind: "Platforms",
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
    {
      slug: "halcyon-health",
      kind: "Platforms",
      title: "Halcyon Care",
      client: "Halcyon Health",
      category: "Healthcare Platform",
      year: "2025",
      summary: "Patient portal and scheduling flow redesigned for clarity and accessibility.",
      role: "Design Engineer",
      stack: ["Next.js", "TypeScript", "Postgres"],
      accentBg: "#E8DDD3",
      accentFg: "#2A1F18",
      pattern: "arch",
      metrics: [
        { label: "Booking Completion", value: "+62%" },
        { label: "Accessibility", value: "AA" },
        { label: "Load Time", value: "1.1s" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "lumen-finance",
      kind: "Platforms",
      title: "Lumen Ledger",
      client: "Lumen Finance",
      category: "Fintech Dashboard",
      year: "2025",
      summary: "Real-time portfolio dashboard with keyboard-first interactions.",
      role: "Lead Frontend",
      stack: ["React", "TypeScript", "D3.js"],
      accentBg: "#10151F",
      accentFg: "#E6ECF5",
      pattern: "grid",
      metrics: [
        { label: "Daily Active Use", value: "3.4×" },
        { label: "Charts", value: "60fps" },
        { label: "Uptime", value: "99.9%" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "orbit-commerce",
      kind: "E-commerce",
      title: "Orbit Supply",
      client: "Orbit Goods",
      category: "Headless Commerce",
      year: "2024",
      summary: "Headless storefront with instant search and one-page checkout.",
      role: "Design & Frontend",
      stack: ["Next.js", "Medusa", "Stripe"],
      accentBg: "#F0E4D2",
      accentFg: "#201A14",
      pattern: "orb",
      metrics: [
        { label: "Revenue per Visit", value: "+91%" },
        { label: "LCP", value: "0.8s" },
        { label: "Lighthouse", value: "100" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "pine-studio",
      kind: "Websites",
      title: "Pine & Co",
      client: "Pine Studio",
      category: "Brand Identity Site",
      year: "2024",
      summary: "Quiet, typographic identity and portfolio for a boutique interior studio.",
      role: "Design Engineer",
      stack: ["Next.js", "MDX", "Motion"],
      accentBg: "#2C3A2E",
      accentFg: "#EEF2E8",
      pattern: "lines",
      metrics: [
        { label: "Awards & Features", value: "8" },
        { label: "Inquiries", value: "2.6×" },
        { label: "Page Weight", value: "<150KB" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "relay-dev",
      kind: "Platforms",
      title: "Relay CLI",
      client: "Relay Tools",
      category: "Developer Docs",
      year: "2024",
      summary: "Documentation platform and interactive playground for a developer tooling startup.",
      role: "Staff Design Engineer",
      stack: ["Next.js", "MDX", "Algolia"],
      accentBg: "#1A1A1C",
      accentFg: "#F2F2F0",
      pattern: "frame",
      metrics: [
        { label: "Support Tickets", value: "-48%" },
        { label: "Monthly Readers", value: "12K" },
        { label: "Search", value: "<50ms" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "tidal-music",
      kind: "Websites",
      title: "Tidal Wave",
      client: "Tidal Records",
      category: "Audio Experience",
      year: "2023",
      summary: "Immersive release microsite with Web Audio visualisers.",
      role: "Creative Developer",
      stack: ["WebGL", "Web Audio", "Next.js"],
      accentBg: "#CFD8DC",
      accentFg: "#12202A",
      pattern: "split",
      metrics: [
        { label: "Plays at Launch", value: "280K" },
        { label: "Avg. Session", value: "4m 40s" },
        { label: "Visuals", value: "60fps" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
    {
      slug: "ember-fitness",
      kind: "Websites",
      title: "Ember Studio",
      client: "Ember Fitness",
      category: "Booking Platform",
      year: "2023",
      summary: "Class booking and membership platform for a boutique fitness studio.",
      role: "Full-Stack Developer",
      stack: ["Next.js", "Prisma", "Stripe"],
      accentBg: "#3A1F1A",
      accentFg: "#FBEDE6",
      pattern: "orb",
      metrics: [
        { label: "Online Bookings", value: "92%" },
        { label: "Membership Growth", value: "+58%" },
        { label: "Checkout Time", value: "<30s" },
      ],
      challenge: "The existing experience was slow, inconsistent and hard to maintain, hiding the quality of the underlying product.",
      solution: "Rebuilt it around a restrained design system, fast rendering and carefully tuned interactions.",
      outcome: "Measurable gains in engagement and performance within the first quarter after launch.",
    },
  ] satisfies Project[],

  testimonials: {
    heading: "The proof is in the work.",
    items: [
      {
        id: "verge",
        label: "Verge Labs",
        quote:
          "Alex is sharp, proactive and genuinely invested. He rebuilt our front end in weeks and our whole team ships faster because of it. We recommend him without hesitation.",
        author: "Elena Vance",
        role: "VP of Product",
        company: "Verge Labs",
      },
      {
        id: "kinetik",
        label: "Kinetik",
        quote:
          "A really great, reliable developer. Very professional, very responsive, and he adapts to the team. Conversion doubled after launch. I recommend him 200%.",
        author: "Marcus Lindqvist",
        role: "Co-Founder",
        company: "Kinetik Acoustics",
      },
      {
        id: "monolith",
        label: "Monolith",
        quote:
          "The follow-up matches the quality of the code. Perfectionism, care for the smallest detail, while keeping the human relationships that matter.",
        author: "Soren Halvorsen",
        role: "Principal Architect",
        company: "Monolith",
      },
      {
        id: "halcyon",
        label: "Halcyon",
        quote:
          "Alex takes the time to understand your business so he can help it grow.",
        author: "Priya Raman",
        role: "Head of Digital",
        company: "Halcyon Health",
      },
    ] satisfies Testimonial[],
  },

  clients: [
    "Kinetik Acoustics",
    "Monolith Architecture",
    "Verge Labs",
    "Solstice Press",
    "Forma Type",
    "Nord Energy",
    "Halcyon Health",
    "Lumen Finance",
    "Orbit Goods",
    "Pine Studio",
    "Relay Tools",
    "Tidal Records",
  ],

  approach: {
    heading: "Modern tools.\nTimeless craft.",
    items: [
      {
        number: "01",
        title: "Strategy",
        description:
          "Scoping, architecture and technical direction. I start by understanding your business, before writing a single line of code.",
        details: [
          "Product & technical scoping",
          "Architecture & data modelling",
          "Roadmap & delivery plan",
        ],
      },
      {
        number: "02",
        title: "Design",
        description:
          "Interfaces and systems built on restraint. Confident enough to whisper, not shout.",
        details: [
          "Interface & interaction design",
          "Component & token systems",
          "Motion prototypes",
        ],
      },
      {
        number: "03",
        title: "Performance",
        description:
          "Development, launch and growth. My sites run on Next.js and TypeScript, and I measure everything I ship.",
        details: [
          "Next.js, React & TypeScript",
          "Core Web Vitals optimisation",
          "Monitoring & analytics",
        ],
      },
    ] satisfies ApproachItem[],
  },

  kpis: {
    heading: "Results,\nnot promises.",
    items: [
      { value: "6", unit: " years", caption: "Building websites and web products" },
      {
        value: "148",
        prefix: "+",
        unit: "%",
        caption: "Conversion lift for Kinetik Audio within 60 days of relaunch",
        linkSlug: "kinetik-studio",
      },
      { value: "100", unit: "/100", caption: "Lighthouse performance on every production build" },
    ],
  },

  services: {
    heading: "Three services.\nOne outcome.",
    intro:
      "I build the product, make it fast and findable, and keep improving it after launch - one developer, from start to finish.",
    items: [
      {
        slug: "build",
        eyebrow: "Build",
        title: "Web development",
        heading: "The site is the strategy.",
        body: "Custom web platforms built on a modern stack. Next.js for the front end, Postgres for data, Stripe for payments, Vercel for hosting. No WordPress. No plugins. No compromises.",
        tags: ["Architecture", "Interfaces", "Development", "CMS integration", "APIs", "Launch and handover"],
        engagement: "4 to 16 weeks",
        stack: ["Next.js", "TypeScript", "Postgres", "Vercel"],
        projects: ["kinetik-studio", "atelier-monolith", "verge-analytics"],
      },
      {
        slug: "attract",
        eyebrow: "Attract",
        title: "SEO and performance",
        heading: "Fast, findable, wired for growth.",
        body: "Technical SEO, structured data and Core Web Vitals are built into the foundations of every project, at no extra cost. Analytics and experimentation are set up so every change is measured.",
        tags: ["Technical SEO", "Core Web Vitals", "Structured data", "Analytics setup", "A/B testing"],
        engagement: "Included in every build",
        stack: ["Lighthouse", "Search Console", "Plausible"],
        projects: ["solstice-editorial", "forma-type", "orbit-commerce"],
      },
      {
        slug: "convert",
        eyebrow: "Convert",
        title: "Product iteration",
        heading: "A product that gets better every month.",
        body: "After launch I stay on as your developer: shipping improvements, fixing what is slow and turning data into better conversion. A monthly retainer, with a clear scope and a clear report.",
        tags: ["Roadmap", "Feature development", "Conversion optimisation", "Monitoring", "Support"],
        engagement: "Monthly retainer, 3-month minimum",
        stack: ["React", "Node.js", "Stripe", "Sentry"],
        projects: ["lumen-finance", "nord-climate", "relay-dev"],
      },
    ],
  },

  journal: [
    {
      slug: "why-we-dropped-wordpress",
      category: "Opinion",
      title: "Why I stopped building on WordPress",
      date: "2026-03-12",
      readTime: "6 min",
      excerpt: "Plugins, patches and performance debt. Here is what changed when I moved every client to Next.js.",
    },
    {
      slug: "lighthouse-100-in-practice",
      category: "Performance",
      title: "Lighthouse 100 in practice",
      date: "2026-02-02",
      readTime: "8 min",
      excerpt: "A perfect score is a side effect, not a goal. The decisions that actually move the numbers.",
    },
    {
      slug: "designing-with-restraint",
      category: "Design",
      title: "Designing with restraint",
      date: "2025-11-18",
      readTime: "5 min",
      excerpt: "Why the most memorable interfaces say less, and how to decide what to leave out.",
    },
    {
      slug: "headless-commerce-notes",
      category: "E-commerce",
      title: "Notes on headless commerce",
      date: "2025-09-04",
      readTime: "7 min",
      excerpt: "What I learned shipping three headless storefronts, and when it is not worth it.",
    },
  ],

  cta: {
    heading: "Let's build something that lasts.",
    buttonLabel: "Talk about your project",
  },
};
