export type PortfolioCategory =
  | "Website Development"
  | "Custom Web Applications"
  | "AI Solutions"
  | "Data Analytics";

export type PortfolioDemo = {
  slug: string;
  title: string;
  badge: "Concept Demonstration" | "Self-Initiated Project";
  category: PortfolioCategory;
  mockupType: "website" | "dashboard" | "ai-assistant" | "analytics";
  objective: string;
  problem: string;
  solution: string;
  outcome: string;
  features: string[];
  techStack: string[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
};

export const portfolioDemos: PortfolioDemo[] = [
  {
    slug: "responsive-business-website",
    title: "Responsive Business Website",
    badge: "Concept Demonstration",
    category: "Website Development",
    mockupType: "website",
    objective:
      "Present services clearly and help visitors submit enquiries without friction across desktop, tablet, and mobile devices.",
    problem:
      "Many small and medium businesses struggle with cluttered or outdated websites that fail to explain what they offer or break on mobile screens, causing visitors to leave without making contact.",
    solution:
      "A structured multi-page web layout with clear value hierarchy, dedicated service sections, responsive breakpoints, accessible navigation, validated contact forms, and clean semantic HTML for search visibility.",
    outcome:
      "Demonstrates how clean visual hierarchy, fast page loads, and clear enquiry pathways help businesses communicate professionalism from the first visit.",
    features: [
      "Responsive layouts for mobile, tablet, and desktop",
      "Dedicated service pages with structured headings",
      "Validated contact forms and enquiry routing",
      "Basic technical and on-page SEO implementation",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Semantic SEO"],
    relatedServiceHref: "/services/website-development",
    relatedServiceLabel: "Explore Website Development",
  },
  {
    slug: "business-operations-dashboard",
    title: "Business Dashboard",
    badge: "Self-Initiated Project",
    category: "Custom Web Applications",
    mockupType: "dashboard",
    objective:
      "Organize selected operational records and present useful day-to-day information in a single browser-based workspace.",
    problem:
      "Teams relying on disconnected spreadsheets and email threads often waste time locating current records, tracking request statuses, or controlling who can view and edit sensitive entries.",
    solution:
      "A custom web application interface combining sidebar navigation, instant search, structured filters, paginated data tables, role-based access views, and high-level operational summary cards.",
    outcome:
      "Demonstrates how internal records, approvals, and team status views can be unified into an accessible, maintainable web portal.",
    features: [
      "Fast search and multi-criteria filtering",
      "Structured data tables with status indicators",
      "Role-based access controls for staff and admins",
      "Summary metrics for quick operational oversight",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    relatedServiceHref: "/services/web-app-development",
    relatedServiceLabel: "Explore Custom Web Applications",
  },
  {
    slug: "ai-knowledge-assistant",
    title: "AI Knowledge Assistant",
    badge: "Concept Demonstration",
    category: "AI Solutions",
    mockupType: "ai-assistant",
    objective:
      "Demonstrate how an AI interface can retrieve relevant information from an approved knowledge source and present grounded responses.",
    problem:
      "Important policies, product guides, and operational answers are frequently buried across long PDFs and internal documents, slowing down teams and customer support.",
    solution:
      "A retrieval-augmented generation (RAG) workspace architecture featuring document ingestion, chunk retrieval, source citations where supported, and structured evaluation checks before responses are trusted.",
    outcome:
      "Demonstrates a responsible AI architecture that emphasizes source grounding, transparent citations, and human oversight over unverified generation.",
    features: [
      "Approved document ingestion and indexing workflow",
      "Relevant context retrieval before response generation",
      "Inline source citations where supported",
      "Response evaluation and human review guardrails",
    ],
    techStack: ["TypeScript", "Python / FastAPI", "LLM APIs", "Vector Retrieval", "Evaluation Checks"],
    relatedServiceHref: "/services/ai-solutions",
    relatedServiceLabel: "Explore AI Solutions & Automation",
  },
  {
    slug: "analytics-kpi-dashboard",
    title: "Analytics Dashboard",
    badge: "Self-Initiated Project",
    category: "Data Analytics",
    mockupType: "analytics",
    objective:
      "Present sample business data through clear charts, date filters, and KPI summaries that support faster review.",
    problem:
      "Raw CSV exports and multi-tab workbooks make it difficult for decision-makers to spot trends, compare time periods, or review key metrics quickly.",
    solution:
      "A clean business intelligence interface built after data cleaning and metric validation, displaying trend lines, category comparisons, date filters, and structured KPI cards.",
    outcome:
      "Demonstrates how prepared datasets can be translated into an intuitive reporting view that highlights meaningful patterns without visual clutter.",
    features: [
      "Structured data cleaning and preparation pipeline",
      "Visual summaries with trend and comparison charts",
      "Interactive date and segment filters",
      "Clear KPI reporting cards for regular review",
    ],
    techStack: ["TypeScript", "React", "Python", "SQL / PostgreSQL", "Data Visualization"],
    relatedServiceHref: "/services/data-analytics",
    relatedServiceLabel: "Explore Data Analytics",
  },
];

export function getPortfolioBySlug(slug: string): PortfolioDemo | undefined {
  return portfolioDemos.find((p) => p.slug === slug);
}
