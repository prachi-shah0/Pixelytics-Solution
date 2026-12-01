export type BlogCategory =
  | "Website Development"
  | "AI & Automation"
  | "Data Analytics"
  | "Web Applications & APIs";

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogArticle = {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  readTime: string;
  featured?: boolean;
  /** Optional ISO or display publication date; omit rather than fabricating dates. */
  publishedDate?: string;
  relatedService: {
    label: string;
    href: string;
    ctaHeadline: string;
    ctaDescription: string;
  };
  intro: string;
  sections: BlogSection[];
};

export const blogCategories: BlogCategory[] = [
  "Website Development",
  "AI & Automation",
  "Data Analytics",
  "Web Applications & APIs",
];

export const blogArticles: BlogArticle[] = [
  {
    slug: "what-should-a-small-business-website-include",
    title: "What Should a Small Business Website Include?",
    category: "Website Development",
    excerpt:
      "A practical checklist of the essential pages, messaging elements, and technical foundations that turn a business website into a reliable enquiry channel.",
    readTime: "5 min read",
    featured: true,
    relatedService: {
      label: "Explore Website Development",
      href: "/services/website-development",
      ctaHeadline: "Planning a New Business Website?",
      ctaDescription:
        "We design responsive, clear, enquiry-focused websites tailored around your services and audience.",
    },
    intro:
      "A small business website does not need dozens of pages or complicated effects to be effective. What it needs is clarity: visitors should quickly understand what you do, who you serve, why they can trust you, and how to take the next step.",
    sections: [
      {
        id: "clear-value-proposition",
        heading: "1. A Clear Above-the-Fold Message",
        paragraphs: [
          "Within the first few seconds on your homepage, a visitor should know what your business offers and how it helps them. Avoid vague slogans that hide your actual service.",
          "Pair a direct headline with a brief supporting explanation and a visible call to action such as requesting a quote, booking a discussion, or viewing services.",
        ],
      },
      {
        id: "core-pages",
        heading: "2. Focused Core Pages",
        paragraphs: [
          "Most small businesses benefit from starting with a concise, well-organized page structure before expanding over time.",
        ],
        bullets: [
          "Home: High-level summary of your services, strengths, and primary call to action.",
          "Services: Clear breakdowns of what you deliver and which problems you solve.",
          "About: Honest context on your approach, values, and location or service area.",
          "Portfolio or Demonstrations: Real examples or structured demonstrations of your capabilities.",
          "Contact: Simple enquiry form, clear next steps, and genuine contact details.",
        ],
      },
      {
        id: "mobile-and-speed",
        heading: "3. Mobile Responsiveness and Fast Loading",
        paragraphs: [
          "A large share of local and international visitors will open your website on a smartphone. Navigation menus, buttons, forms, and typography must remain comfortable to read and tap on small screens.",
          "Keep layouts clean, compress assets properly, and avoid unnecessary scripts that slow down page rendering.",
        ],
      },
      {
        id: "trust-and-seo",
        heading: "4. Practical SEO and Trust Signals",
        paragraphs: [
          "Every page should have a unique title, accurate meta description, logical heading hierarchy, and descriptive links. Include transparent policies (Privacy Policy and Terms of Service) and avoid unverified claims—honest, specific explanations build far stronger trust.",
        ],
      },
    ],
  },
  {
    slug: "website-development-cost-in-india",
    title: "Website Development Cost in India: What Affects the Price?",
    category: "Website Development",
    excerpt:
      "Understand the real technical and scope factors—from page count and custom design to integrations and maintenance—that determine website pricing.",
    readTime: "6 min read",
    relatedService: {
      label: "Explore Website Development",
      href: "/services/website-development",
      ctaHeadline: "Want a Realistic Estimate for Your Website?",
      ctaDescription:
        "Share your planned pages, required features, and timeline to receive a clear, scope-based proposal.",
    },
    intro:
      "When businesses request quotes for website development in India, prices can vary widely. That gap usually reflects meaningful differences in scope, customization, code quality, and post-launch support rather than arbitrary pricing.",
    sections: [
      {
        id: "scope-and-pages",
        heading: "1. Number of Pages and Content Structure",
        paragraphs: [
          "A focused landing page or five-page informational website takes significantly less planning and engineering than a fifteen-page multi-service site with a blog, portfolio filter, and interactive enquiry flows.",
          "Whether your text and visual assets are ready before development also affects both timeline and effort.",
        ],
      },
      {
        id: "design-customization",
        heading: "2. Custom Design vs Pre-Built Templates",
        paragraphs: [
          "Custom-designed interfaces tailored to your brand palette, typography, and content structure require dedicated UI/UX planning, custom visuals, and thorough responsive testing across viewports.",
        ],
      },
      {
        id: "features-and-integrations",
        heading: "3. Functionality and Integrations",
        paragraphs: [
          "Features beyond static pages directly influence engineering time:",
        ],
        bullets: [
          "Validated enquiry forms with backend email notifications and spam protection",
          "Content management systems (CMS) for self-service editing",
          "E-commerce catalogues, checkout flows, and payment gateways",
          "CRM connections, analytics tracking, or third-party API integrations",
        ],
      },
      {
        id: "quality-and-maintenance",
        heading: "4. Performance, SEO Structure, and Ongoing Support",
        paragraphs: [
          "Clean, maintainable code, accessibility checks, technical SEO setup, and deployment support save costs over the long run by reducing rework. Confirm upfront whether hosting, domain setup, and ongoing maintenance are separate from the initial build.",
        ],
      },
    ],
  },
  {
    slug: "responsive-website-design-practical-guide",
    title: "Responsive Website Design: A Practical Guide",
    category: "Website Development",
    excerpt:
      "How mobile-first layouts, fluid grids, readable typography, and breakpoint testing ensure your website works comfortably on every screen size.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore Website Development",
      href: "/services/website-development",
      ctaHeadline: "Need a Website That Works Seamlessly on Mobile?",
      ctaDescription:
        "We design and test every layout from compact smartphones to widescreen desktop monitors.",
    },
    intro:
      "Responsive design means a website adapts naturally to the screen on which it is viewed—whether a compact 360px smartphone, a tablet, a laptop, or a wide desktop monitor—without broken columns or horizontal scrolling.",
    sections: [
      {
        id: "mobile-first-thinking",
        heading: "1. Start With Mobile-First Hierarchy",
        paragraphs: [
          "Designing for smaller screens first forces clear prioritization. When vertical space is limited, the headline, primary explanation, and core call to action must come first, with supporting visuals stacked cleanly below.",
        ],
      },
      {
        id: "fluid-grids-and-spacing",
        heading: "2. Use Fluid Grids and Predictable Breakpoints",
        paragraphs: [
          "Modern CSS Grid and Flexbox layouts allow multi-column desktop sections to collapse smoothly into single-column stacks on mobile.",
        ],
        bullets: [
          "Prevent horizontal overflow on narrow screens (360px–430px).",
          "Keep touch targets (buttons, menu controls, form inputs) comfortably sized.",
          "Adjust typography scales and section padding smoothly across tablet and desktop breakpoints.",
        ],
      },
      {
        id: "navigation-and-media",
        heading: "3. Rethink Navigation and Visuals Across Devices",
        paragraphs: [
          "Desktop headers with dropdown menus should transition into clean, keyboard-accessible mobile drawers. SVG illustrations, UI mockups, and responsive images should scale cleanly without clipping labels or stretching aspect ratios.",
        ],
      },
    ],
  },
  {
    slug: "how-small-businesses-can-start-using-ai",
    title: "How Small Businesses Can Start Using AI",
    category: "AI & Automation",
    excerpt:
      "A grounded roadmap for identifying practical, high-value AI workflows without unnecessary complexity or unrealistic promises.",
    readTime: "6 min read",
    relatedService: {
      label: "Explore AI Solutions & Automation",
      href: "/services/ai-solutions",
      ctaHeadline: "Exploring Practical AI for Your Business?",
      ctaDescription:
        "Let us evaluate your workflows, data readiness, and high-value automation opportunities together.",
    },
    intro:
      "Adopting AI does not require building custom foundation models or overhauling your entire business overnight. For most small and medium businesses, the best results come from targeting one well-defined bottleneck and implementing a focused, testable solution.",
    sections: [
      {
        id: "start-with-the-bottleneck",
        heading: "1. Start With a Real Operational Bottleneck",
        paragraphs: [
          "Look for repetitive, information-heavy tasks where staff spend significant time sorting, summarizing, or searching rather than making strategic decisions.",
        ],
        bullets: [
          "Answering recurring product or service questions from approved documentation",
          "Extracting structured fields from invoices, briefs, or intake forms",
          "Drafting initial summaries of long notes or operational updates",
          "Routing incoming enquiries with consistent categorization",
        ],
      },
      {
        id: "check-data-readiness",
        heading: "2. Review Your Data Before Choosing Tools",
        paragraphs: [
          "AI output quality depends heavily on the accuracy and organization of the source information it receives. Before automating, confirm that reference documents are current and clearly define what data must remain private.",
        ],
      },
      {
        id: "prototype-and-human-review",
        heading: "3. Prototype Small and Keep Human Oversight",
        paragraphs: [
          "Test a narrow prototype on real representative examples to check accuracy, latency, and API costs. For customer-facing or high-impact decisions, include human approval steps so your team stays in control of final outputs.",
        ],
      },
    ],
  },
  {
    slug: "what-is-rag-and-when-is-it-useful",
    title: "What Is RAG and When Is It Useful?",
    category: "AI & Automation",
    excerpt:
      "A clear explanation of Retrieval-Augmented Generation, how it grounds LLM answers in approved documents, and when it beats model fine-tuning.",
    readTime: "6 min read",
    relatedService: {
      label: "Explore AI Solutions & Automation",
      href: "/services/ai-solutions",
      ctaHeadline: "Want an AI Assistant Grounded in Your Knowledge Base?",
      ctaDescription:
        "We design retrieval-augmented assistants with clear access boundaries, source citations, and evaluation.",
    },
    intro:
      "Retrieval-Augmented Generation (RAG) is an architecture that connects a language model to an external, approved knowledge source—such as your company handbook, service documentation, or product catalogue—so answers are grounded in relevant retrieved passages.",
    sections: [
      {
        id: "how-rag-works",
        heading: "1. How RAG Works in Practice",
        paragraphs: [
          "Instead of relying only on what a general model learned during training, a RAG workflow runs in clear stages:",
        ],
        bullets: [
          "Ingest and chunk approved documents into searchable segments.",
          "When a user asks a question, retrieve the most relevant segments.",
          "Pass those retrieved excerpts alongside the question to the language model.",
          "Generate an answer grounded in the supplied context, with citations where supported.",
        ],
      },
      {
        id: "when-rag-fits",
        heading: "2. When RAG Is the Right Choice",
        paragraphs: [
          "RAG is especially useful when your information changes regularly, when responses must reference specific internal policies or specifications, and when you want to update knowledge simply by updating documents rather than retraining a model.",
        ],
      },
      {
        id: "limitations-to-plan-for",
        heading: "3. Limitations to Design Around",
        paragraphs: [
          "RAG reduces guesswork but does not eliminate errors completely. Poorly formatted source files, outdated documents, or overly broad retrieval can still degrade answers. Good implementations combine clean document preparation, permission checks, evaluation tests, and clear fallback behavior when no relevant source exists.",
        ],
      },
    ],
  },
  {
    slug: "ai-chatbots-vs-traditional-chatbots",
    title: "AI Chatbots vs Traditional Chatbots",
    category: "AI & Automation",
    excerpt:
      "Compare rule-based flows and LLM-powered assistants so you can choose the right conversational approach for your website or support workflow.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore AI Solutions & Automation",
      href: "/services/ai-solutions",
      ctaHeadline: "Considering a Chatbot or Assistant?",
      ctaDescription:
        "We help you select the right balance of structured flows, knowledge retrieval, and human handoff.",
    },
    intro:
      "Not every website chat experience requires a large language model, and not every support need fits rigid decision trees. Comparing traditional rule-based chatbots with AI-powered assistants clarifies which approach fits your use case.",
    sections: [
      {
        id: "traditional-chatbots",
        heading: "1. Traditional Rule-Based Chatbots",
        paragraphs: [
          "Traditional chatbots follow predefined menus, buttons, and keyword rules. They are predictable, inexpensive to run, and ideal when users only need to select from fixed paths such as checking opening hours, routing a form, or booking a slot.",
        ],
      },
      {
        id: "ai-powered-chatbots",
        heading: "2. AI-Powered Assistants",
        paragraphs: [
          "AI chatbots use natural language understanding and retrieval to interpret varied phrasing, answer nuanced questions across approved documents, and summarize context for human teams.",
        ],
      },
      {
        id: "choosing-hybrid",
        heading: "3. Why a Hybrid Approach Often Works Best",
        paragraphs: [
          "Many practical business deployments combine both: structured buttons for predictable tasks (like submitting an enquiry or selecting a service) paired with grounded AI retrieval for open-ended questions, plus clear escalation to a real person when needed.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-business-dashboard-useful",
    title: "What Makes a Business Dashboard Useful?",
    category: "Data Analytics",
    excerpt:
      "Why the best business dashboards focus on clear decisions, validated metrics, and clean visual hierarchy instead of cramming every chart onto one screen.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore Data Analytics",
      href: "/services/data-analytics",
      ctaHeadline: "Need a Dashboard Your Team Actually Uses?",
      ctaDescription:
        "We design clear, validated KPI dashboards tailored to the questions your business reviews regularly.",
    },
    intro:
      "A dashboard packed with twenty colorful charts looks impressive for five minutes—and then gets ignored. A useful business dashboard answers specific operational questions quickly and reliably.",
    sections: [
      {
        id: "decision-first-metrics",
        heading: "1. Start With Questions, Not Charts",
        paragraphs: [
          "Before choosing a visual layout, define who will open the dashboard, how often they will check it, and what decisions it should inform—such as tracking enquiry volume, sales trends, inventory status, or project completion.",
        ],
      },
      {
        id: "visual-hierarchy",
        heading: "2. Clear Hierarchy and Thoughtful Filters",
        paragraphs: [
          "Place high-level KPI summaries at the top, followed by trend views and detailed breakdowns below. Provide practical filters (such as date range, category, or region) without overwhelming users with dozens of toggles.",
        ],
      },
      {
        id: "validated-definitions",
        heading: "3. Consistent Metric Definitions",
        paragraphs: [
          "If two reports calculate revenue or active enquiries differently, teams quickly lose confidence in the dashboard. Document how each metric is calculated and validate totals against source records before delivery.",
        ],
      },
    ],
  },
  {
    slug: "data-cleaning-why-it-matters-before-analysis",
    title: "Data Cleaning: Why It Matters Before Analysis",
    category: "Data Analytics",
    excerpt:
      "Duplicate records, inconsistent dates, and missing fields can quietly distort business reports. Here is why preparation comes before visualization.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore Data Analytics",
      href: "/services/data-analytics",
      ctaHeadline: "Struggling With Scattered Spreadsheets?",
      ctaDescription:
        "We help clean, structure, and connect your business data so your reporting rests on solid ground.",
    },
    intro:
      "Even the cleanest analytics dashboard cannot compensate for messy underlying data. Data cleaning and preparation are often the most important—and most overlooked—steps in turning business records into reliable insights.",
    sections: [
      {
        id: "common-data-issues",
        heading: "1. Common Issues Hidden in Business Exports",
        paragraphs: [
          "When data is gathered from multiple forms, spreadsheets, or software tools, subtle inconsistencies accumulate quickly:",
        ],
        bullets: [
          "Duplicate customer or transaction rows inflating totals",
          "Mixed date formats (DD/MM/YYYY vs MM/DD/YYYY) breaking monthly trends",
          "Inconsistent category labels (e.g., 'Web Dev', 'Website', 'web-dev')",
          "Blank values or placeholder text inside numeric columns",
        ],
      },
      {
        id: "repeatable-preparation",
        heading: "2. Make Preparation Repeatable",
        paragraphs: [
          "Instead of manually fixing spreadsheets before every monthly meeting, structuring repeatable cleaning steps ensures every refresh follows the same validation rules—saving hours and reducing human error.",
        ],
      },
      {
        id: "transparency-about-limits",
        heading: "3. Understand Data Limitations",
        paragraphs: [
          "Good analysis also notes where data is incomplete or unavailable. Recognizing gaps upfront prevents teams from drawing overconfident conclusions from partial records.",
        ],
      },
    ],
  },
  {
    slug: "website-vs-web-application-whats-the-difference",
    title: "Website vs Web Application: What's the Difference?",
    category: "Web Applications & APIs",
    excerpt:
      "Learn when your business needs an informational marketing website, when it needs a custom web application, and how the two can work together.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore Custom Web Applications",
      href: "/services/web-app-development",
      ctaHeadline: "Not Sure Whether You Need a Website or a Web App?",
      ctaDescription:
        "Tell us what your users need to accomplish, and we will help define the right technical scope.",
    },
    intro:
      "Both websites and web applications run in a browser, which often blurs the distinction during early project planning. Understanding the difference helps you scope features, budgets, and timelines accurately.",
    sections: [
      {
        id: "what-a-website-does",
        heading: "1. What a Website Is Built For",
        paragraphs: [
          "A website primarily communicates information, showcases services or products, supports search discovery, and captures enquiries. Most visitors read content, browse pages, and submit forms without needing personalized user accounts.",
        ],
      },
      {
        id: "what-a-web-app-does",
        heading: "2. What a Web Application Is Built For",
        paragraphs: [
          "A web application focuses on interactive workflows and state management. Users log in, manage records, filter datasets, approve requests, generate reports, or collaborate across role-based permissions backed by a database and APIs.",
        ],
      },
      {
        id: "combining-both",
        heading: "3. When Both Work Together",
        paragraphs: [
          "Many growing businesses use a fast public website to attract enquiries alongside a connected internal dashboard or client portal for managing delivery. Separating public marketing pages from operational tools keeps both easier to maintain and scale.",
        ],
      },
    ],
  },
  {
    slug: "what-is-an-api-integration",
    title: "What Is an API Integration?",
    category: "Web Applications & APIs",
    excerpt:
      "A plain-language explanation of how APIs let websites, CRMs, payment systems, and databases exchange data securely without manual copy-pasting.",
    readTime: "5 min read",
    relatedService: {
      label: "Explore API Integration & Maintenance",
      href: "/services/api-integration-maintenance",
      ctaHeadline: "Need to Connect Your Website or Business Systems?",
      ctaDescription:
        "We build reliable REST APIs and connect supported third-party services with proper validation and error handling.",
    },
    intro:
      "An API (Application Programming Interface) is a structured bridge that allows two software systems to communicate safely. An API integration connects your website or application to another service so data flows automatically instead of being copied by hand.",
    sections: [
      {
        id: "everyday-examples",
        heading: "1. Everyday Business Examples of API Integrations",
        paragraphs: [
          "Even straightforward business websites often rely on API integrations behind the scenes:",
        ],
        bullets: [
          "Sending website contact form submissions into an email service or CRM",
          "Connecting an e-commerce checkout to a supported payment provider",
          "Syncing records between an internal web dashboard and a central database",
          "Calling an AI language model API from a secure backend endpoint",
        ],
      },
      {
        id: "reliability-and-security",
        heading: "2. Why Proper Engineering Matters",
        paragraphs: [
          "Well-built integrations keep secret API keys on the server (never exposed in browser code), validate incoming and outgoing data, handle timeouts or rate limits gracefully, and log failures clearly so problems can be diagnosed quickly.",
        ],
      },
      {
        id: "assessing-feasibility",
        heading: "3. Checking Integration Feasibility First",
        paragraphs: [
          "Before promising an integration, it is important to review the third-party provider's documentation, authentication requirements, pricing tiers, and access permissions so there are no surprises during development.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}

export function getRelatedArticles(current: BlogArticle, limit = 3): BlogArticle[] {
  const sameCategory = blogArticles.filter(
    (a) => a.slug !== current.slug && a.category === current.category
  );
  const others = blogArticles.filter(
    (a) => a.slug !== current.slug && a.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
