export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  year: string;
  summary: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const site = {
  title: "Nour Abeid | Portfolio",
  author: "Nour Abeid",
  handle: "nsaal4",
  role: "Software Engineer",
  eyebrow: "Available for selected projects & collaborations",
  tagline:
    "Building fast, reliable software and clean interfaces for the modern web.",
  description:
    "Personal portfolio of Nour Abeid — software engineer focused on web architecture, clean interfaces, and dependable systems.",
  url: "https://nsaal4.github.io",
  ogImage: "/og-image.png",
  // Replace with your real email address before publishing.
  email: "nour@example.com",
  // Drop your PDF at public/resume.pdf or point this to an external URL.
  // Set to null to hide the Resume button in the hero.
  resumeUrl: "/resume.pdf" as string | null,
  location: "Remote / Worldwide",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const about = {
  paragraphs: [
    "I'm Nour Abeid, a software engineer who cares about clear architecture, crisp user interfaces, and maintainable systems. This starter bio is ready to be tailored to your background, specialties, and engineering story.",
    "I enjoy working across the full stack—from accessible, low-overhead web frontends to resilient APIs, automation, and developer tooling—keeping complexity low and performance high.",
  ],
  highlights: [
    {
      label: "Focus",
      value: "Web architecture, frontend craft, and reliable backend services",
    },
    {
      label: "Principles",
      value: "Semantic markup, measurable performance, and simple abstractions",
    },
    {
      label: "Location",
      value: site.location,
    },
  ],
};

// Placeholder starter projects — replace titles, summaries, tags, and URLs in src/data/portfolio.ts.
export const projects: Project[] = [
  {
    title: "Atlas Telemetry Dashboard",
    year: "2026",
    summary:
      "Placeholder project: Real-time service health and latency monitor featuring keyboard-first filtering, low-latency streaming updates, and accessible data visualizations.",
    tags: ["TypeScript", "Astro", "WebSockets", "CSS"],
    liveUrl: "https://nsaal4.github.io",
    repoUrl: "https://github.com/nsaal4",
  },
  {
    title: "Meridian CLI & Task Runner",
    year: "2025",
    summary:
      "Placeholder project: Zero-dependency command-line workspace orchestrator that caches deterministic build graphs and cuts CI execution time across monorepos.",
    tags: ["Node.js", "TypeScript", "CLI", "GitHub Actions"],
    repoUrl: "https://github.com/nsaal4",
  },
  {
    title: "Kestrel Design Tokens",
    year: "2025",
    summary:
      "Placeholder project: Lightweight, WCAG-verified OKLCH token library and vanilla CSS component kit built with cascade layers and native browser primitives.",
    tags: ["CSS", "OKLCH", "Accessibility", "Design Systems"],
    liveUrl: "https://nsaal4.github.io",
    repoUrl: "https://github.com/nsaal4",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "TypeScript",
      "JavaScript (ESNext)",
      "HTML5",
      "Modern CSS",
      "Python",
      "SQL",
    ],
  },
  {
    category: "Web & Frontend",
    items: [
      "Astro",
      "React",
      "Semantic HTML & WCAG AA",
      "Design Systems",
      "Core Web Vitals",
      "Responsive Architecture",
    ],
  },
  {
    category: "Backend & Tooling",
    items: [
      "Node.js",
      "REST & GraphQL APIs",
      "PostgreSQL",
      "Git & GitHub Actions",
      "Docker",
      "Automated Testing",
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/nsaal4",
    handle: "@nsaal4",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    handle: "linkedin.com/in/your-handle",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
  },
];
