export const siteConfig = {
  name: "Pixelytics Solutions",
  shortName: "Pixelytics",
  tagline: "Building Digital Experiences. Enabling Smarter Growth.",
  logoTagline: "Data Analytics & AI/ML Solutions",
  keywordsSummary: "Web Development · AI Solutions · Data Analytics",
  location: "Ahmedabad, Gujarat, India",
  remoteNote: "We work remotely with clients across India and international markets.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pixelyticssolutions.com",
  // Only rendered as a mailto link when configured via NEXT_PUBLIC_CONTACT_EMAIL
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  // Social profiles are only displayed when actual URLs are configured
  socials: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "" },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "" },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL?.trim() || "" },
  ].filter((s) => Boolean(s.href)),
};

export const serviceNavItems = [
  {
    label: "Website Development",
    shortLabel: "Website Development",
    href: "/services/website-development",
    summary: "Responsive, SEO-friendly business websites built to convert enquiries.",
  },
  {
    label: "Custom Web Applications",
    shortLabel: "Web Applications",
    href: "/services/web-app-development",
    summary: "Dashboards, portals, CRM tools, and workflow systems.",
  },
  {
    label: "AI Solutions & Automation",
    shortLabel: "AI Solutions",
    href: "/services/ai-solutions",
    summary: "Practical chatbots, RAG assistants, and intelligent automation.",
  },
  {
    label: "Data Analytics",
    shortLabel: "Data Analytics",
    href: "/services/data-analytics",
    summary: "Interactive business dashboards, KPI tracking, and data preparation.",
  },
  {
    label: "API Integration & Maintenance",
    shortLabel: "API Integration & Maintenance",
    href: "/services/api-integration-maintenance",
    summary: "Connected systems, third-party APIs, and dependable ongoing care.",
  },
] as const;

export const mainNavItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
