import type { FaqItem } from "./faqData";

export type ServiceSlug =
  | "website-development"
  | "web-app-development"
  | "ai-solutions"
  | "data-analytics"
  | "api-integration-maintenance";

export type ServiceDefinition = {
  slug: ServiceSlug;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  homeSummary: string;
  overviewDescription: string;
  heroHeading: string;
  heroIntro: string;
  suitableFor: string[];
  offeringsTitle: string;
  offerings: { title: string; description?: string }[];
  secondarySectionTitle: string;
  secondaryItems: { title: string; description?: string }[];
  processTitle: string;
  processSteps: string[];
  callout?: {
    title: string;
    body: string;
    tags?: string[];
  };
  faqs: FaqItem[];
  ctaLabel: string;
  ctaHeading: string;
  ctaDescription: string;
  seo: {
    title: string;
    description: string;
  };
};

export const servicesList: ServiceDefinition[] = [
  {
    slug: "website-development",
    href: "/services/website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    eyebrow: "Website Development Services",
    homeSummary:
      "Create a professional, responsive website that represents your brand, communicates your value, and helps turn visitors into enquiries.",
    overviewDescription:
      "We build responsive, user-friendly websites designed to present your business clearly, guide visitors toward enquiries, and perform reliably across devices.",
    heroHeading:
      "Websites Designed to Represent Your Business and Generate Opportunities",
    heroIntro:
      "Your website is often the first place potential customers learn about your business. Pixelytics Solutions builds responsive, user-friendly websites that present your services clearly and make it easier for visitors to take the next step.",
    suitableFor: [
      "Startups & New Businesses",
      "Professional Services",
      "Small & Medium Businesses",
      "Agencies & Consultants",
    ],
    offeringsTitle: "Website Solutions We Build",
    offerings: [
      {
        title: "Business Websites",
        description:
          "Structured multi-page websites that communicate your services, strengths, and credibility clearly.",
      },
      {
        title: "Landing Pages",
        description:
          "Focused campaign and product pages engineered around clear messaging and enquiry conversion.",
      },
      {
        title: "Portfolio Websites",
        description:
          "Clean, visual showcases tailored for studios, independent professionals, and agencies.",
      },
      {
        title: "E-commerce Websites",
        description:
          "Organized product catalogues, clear purchasing flows, and responsive storefront experiences.",
      },
      {
        title: "Website Redesign",
        description:
          "Modernizing outdated layouts, navigation, responsiveness, and technical structure.",
      },
    ],
    secondarySectionTitle: "Key Features Included",
    secondaryItems: [
      { title: "Responsive layouts for mobile, tablet, and desktop" },
      { title: "Clear navigation and calls to action" },
      { title: "Contact forms and enquiry flows" },
      { title: "Search-engine-friendly page structure" },
      { title: "Performance-conscious implementation" },
      { title: "Appropriate accessibility considerations" },
      { title: "Analytics and third-party integrations where required" },
    ],
    processTitle: "Website Development Process",
    processSteps: [
      "Understand your business and audience.",
      "Define pages, content, and functionality.",
      "Create the design and responsive layout.",
      "Develop and test the website.",
      "Deploy it to the agreed hosting environment.",
    ],
    faqs: [
      {
        question: "How long does website development take?",
        answer:
          "A simple website may take around one to two weeks, while larger or more customized projects can take several weeks. The timeline depends on scope, content readiness, feedback, and integrations.",
      },
      {
        question: "Will my website work on mobile devices?",
        answer:
          "Responsive behavior is included in the planned scope so the website can adapt to common screen sizes and devices.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes, where the selected implementation includes a content management system or suitable editing interface. A static website may require developer assistance for content changes.",
      },
      {
        question: "Is SEO included?",
        answer:
          "Basic technical and on-page SEO can be included in the agreed scope. Search rankings are not guaranteed and require ongoing work.",
      },
    ],
    ctaLabel: "Request a Website Proposal",
    ctaHeading: "Ready to Build a Stronger Online Presence?",
    ctaDescription:
      "Share your business goals, required pages, and timeline to start planning a website built around your audience.",
    seo: {
      title: "Website Development Services in Ahmedabad & India",
      description:
        "Responsive, SEO-friendly business websites, landing pages, portfolio sites, and redesigns built by Pixelytics Solutions.",
    },
  },
  {
    slug: "web-app-development",
    href: "/services/web-app-development",
    title: "Custom Web Applications",
    shortTitle: "Custom Web Applications",
    eyebrow: "Custom Web Application Development",
    homeSummary:
      "Transform business processes into reliable digital applications, dashboards, portals, and management systems.",
    overviewDescription:
      "When off-the-shelf software does not fit your workflow, we build browser-based applications tailored around your users, data, and operational processes.",
    heroHeading: "Turn Your Business Processes into Practical Digital Tools",
    heroIntro:
      "When off-the-shelf software does not fit your workflow, a custom web application can help bring your operations into one organized system. Pixelytics Solutions builds browser-based applications designed around your users, data, processes, and business requirements.",
    suitableFor: [
      "Growing Operations Teams",
      "Service & HR Businesses",
      "Startups Building MVPs",
      "Organizations Outgrowing Spreadsheets",
    ],
    offeringsTitle: "What We Build",
    offerings: [
      { title: "Administrative dashboards" },
      { title: "CRM and lead management tools" },
      { title: "Employee and internal management systems" },
      { title: "Customer portals" },
      { title: "Inventory and record-management applications" },
      { title: "Reporting and analytics interfaces" },
      { title: "Workflow and approval systems" },
      { title: "Custom database-driven platforms" },
    ],
    secondarySectionTitle: "Core Capabilities",
    secondaryItems: [
      {
        title: "User Authentication",
        description:
          "Login, account management, and access controls according to the application requirements.",
      },
      {
        title: "Role-Based Permissions",
        description:
          "Different permissions for administrators, staff, customers, and other user types where needed.",
      },
      {
        title: "Database Design",
        description:
          "Structured storage and retrieval of application data using an appropriate database.",
      },
      {
        title: "Backend APIs",
        description:
          "APIs that connect the frontend, database, and approved third-party services.",
      },
      {
        title: "Reporting & Dashboards",
        description:
          "Useful summaries, tables, filters, and visualizations based on available data.",
      },
      {
        title: "Integrations",
        description:
          "Connect external services and existing systems when supported by their APIs and access permissions.",
      },
    ],
    processTitle: "Application Delivery Process",
    processSteps: [
      "Requirements discovery",
      "Architecture and planning",
      "UI development",
      "Backend and database development",
      "Testing",
      "Deployment",
    ],
    callout: {
      title: "Technology Approach",
      body: "Depending on requirements, this may include React, TypeScript, Tailwind CSS, FastAPI, Node.js, PostgreSQL, and other suitable tools chosen for maintainability and performance.",
      tags: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Node.js", "PostgreSQL"],
    },
    faqs: [
      {
        question: "Can you build an application from scratch?",
        answer:
          "Yes. We can discuss a custom solution based on your workflow, required features, users, and budget.",
      },
      {
        question: "Can it connect to an existing database or API?",
        answer:
          "Potentially, provided the system supports integration and the required access is available.",
      },
      {
        question: "Can the application be expanded later?",
        answer:
          "The architecture and delivery plan can account for future features, subject to the agreed scope.",
      },
    ],
    ctaLabel: "Discuss My Web Application",
    ctaHeading: "Have a Workflow Ready to Become a Web Application?",
    ctaDescription:
      "Tell us about your users, processes, and goals so we can outline a practical architecture and delivery roadmap.",
    seo: {
      title: "Custom Web Application Development Services",
      description:
        "Custom dashboards, CRM tools, customer portals, and database-driven web applications built around your business workflow.",
    },
  },
  {
    slug: "ai-solutions",
    href: "/services/ai-solutions",
    title: "AI Solutions & Automation",
    shortTitle: "AI Solutions & Automation",
    eyebrow: "AI Solutions & Workflow Automation",
    homeSummary:
      "Use AI-powered features and intelligent automation to reduce repetitive work, improve productivity, and create better digital experiences.",
    overviewDescription:
      "Explore and integrate practical AI capabilities—from knowledge assistants and document processing to LLM APIs and workflow automation—implemented responsibly.",
    heroHeading: "Make Your Workflows Smarter with Practical AI",
    heroIntro:
      "Artificial intelligence can help businesses organize information, answer questions, process documents, and automate repetitive tasks. The value comes from choosing the right use case and implementing it responsibly. Pixelytics Solutions helps businesses explore and integrate AI-powered capabilities into websites, internal applications, and operational workflows.",
    suitableFor: [
      "Knowledge-Heavy Teams",
      "Customer Support & Operations",
      "Startups Adding AI Features",
      "Service Providers Automating Workflows",
    ],
    offeringsTitle: "AI Capabilities & Services",
    offerings: [
      {
        title: "AI Chatbots & Assistants",
        description:
          "Create conversational interfaces that help users find information, navigate services, or interact with approved business knowledge.",
      },
      {
        title: "Document Intelligence",
        description:
          "Build workflows for extracting, organizing, summarizing, and searching information in supported documents.",
      },
      {
        title: "Knowledge Assistants & RAG",
        description:
          "Develop retrieval-augmented generation solutions that retrieve relevant information from approved data sources to help ground responses.",
      },
      {
        title: "LLM API Integration",
        description:
          "Connect suitable language models to existing websites, applications, and business processes.",
      },
      {
        title: "Workflow Automation",
        description:
          "Identify repetitive tasks that may benefit from automated processing, structured outputs, notifications, and human approval steps.",
      },
      {
        title: "AI-Powered Internal Tools",
        description:
          "Explore practical tools for summarization, information retrieval, classification, and content assistance.",
      },
    ],
    secondarySectionTitle: "Responsible Implementation Considerations",
    secondaryItems: [
      {
        title: "Data Privacy & Access Boundaries",
        description:
          "Designing retrieval and API calls around approved data sources and user permissions.",
      },
      {
        title: "Grounded Retrieval & Evaluation",
        description:
          "Testing representative scenarios for accuracy, latency, cost, and edge cases before launch.",
      },
      {
        title: "Output Validation & Guardrails",
        description:
          "Structuring outputs and fallbacks to handle incomplete or uncertain model responses.",
      },
      {
        title: "Human-in-the-Loop Oversight",
        description:
          "Keeping human review in place for sensitive, customer-facing, or high-impact actions.",
      },
    ],
    processTitle: "AI Development Process",
    processSteps: [
      "Identify a clear business problem.",
      "Evaluate data availability and quality.",
      "Choose an appropriate model and architecture.",
      "Develop a prototype and test representative cases.",
      "Evaluate accuracy, latency, cost, and failure modes.",
      "Deploy with suitable access controls, monitoring, and human oversight.",
    ],
    callout: {
      title: "Responsible AI",
      body: "AI systems can make mistakes and may produce incomplete or inaccurate responses. We consider data privacy, access permissions, evaluation, output validation, and human review according to the use case.",
    },
    faqs: [
      {
        question: "Can AI be integrated into my existing website?",
        answer:
          "Yes, if the website architecture and chosen services support the required integration.",
      },
      {
        question: "Do I need to train my own AI model?",
        answer:
          "Not necessarily. Many projects can start with an existing model, appropriate prompts, retrieval, and integrations. Custom training is evaluated only when there is a clear reason.",
      },
      {
        question: "Can AI automate my entire business process?",
        answer:
          "Some steps can be automated, but feasibility depends on process complexity, data quality, system access, and the consequences of errors. Sensitive or high-impact actions may need human approval.",
      },
    ],
    ctaLabel: "Discuss an AI Project",
    ctaHeading: "Exploring a Practical AI Use Case?",
    ctaDescription:
      "Share the workflow or knowledge challenge you want to improve, and we can evaluate feasible, responsible options together.",
    seo: {
      title: "AI Solutions, RAG Assistants & Automation Services",
      description:
        "Practical AI chatbots, RAG knowledge assistants, document intelligence, LLM API integrations, and workflow automation by Pixelytics Solutions.",
    },
  },
  {
    slug: "data-analytics",
    href: "/services/data-analytics",
    title: "Data Analytics",
    shortTitle: "Data Analytics",
    eyebrow: "Data Analytics & Business Dashboards",
    homeSummary:
      "Turn business data into understandable dashboards, meaningful insights, and reports that support informed decisions.",
    overviewDescription:
      "We help structure business data, automate recurring reporting, and build interactive dashboards so your team can monitor important metrics clearly.",
    heroHeading: "Turn Business Data into Clearer Decisions",
    heroIntro:
      "Business data becomes more valuable when it is organized, understandable, and connected to the questions you need to answer. Pixelytics Solutions helps structure data, develop reports, and create dashboards that make important metrics easier to explore.",
    suitableFor: [
      "Data-Driven Businesses",
      "Retail & E-commerce Teams",
      "Operations & Management",
      "Growing Startups Tracking KPIs",
    ],
    offeringsTitle: "Analytics & Dashboard Services",
    offerings: [
      {
        title: "Interactive Dashboards",
        description:
          "Clean visual views with filters, charts, and summaries built around the metrics that matter to your team.",
      },
      {
        title: "Data Cleaning & Preparation",
        description:
          "Structuring messy spreadsheets, exports, and records so calculations are consistent and dependable.",
      },
      {
        title: "Automated Reporting",
        description:
          "Reducing manual copy-pasting with scheduled updates where data sources and hosting support them.",
      },
      {
        title: "Database Integration",
        description:
          "Connecting operational databases and business exports into organized reporting views.",
      },
      {
        title: "KPI Monitoring",
        description:
          "Tracking sales, enquiries, activity, and operational indicators in one accessible interface.",
      },
      {
        title: "Exploratory Data Analysis",
        description:
          "Reviewing available datasets to surface trends, anomalies, and questions worth investigating further.",
      },
    ],
    secondarySectionTitle: "Potential Use Cases",
    secondaryItems: [
      { title: "Sales performance" },
      { title: "Website activity" },
      { title: "Customer enquiries" },
      { title: "Operational reporting" },
      { title: "Transaction analysis" },
      { title: "Internal business metrics" },
    ],
    processTitle: "Our Analytics Approach",
    processSteps: [
      "Understand the business questions.",
      "Review available data and its limitations.",
      "Clean and prepare the data where required.",
      "Build relevant metrics and visualizations.",
      "Validate calculations and results.",
      "Deliver the agreed dashboard, report, or workflow.",
    ],
    faqs: [
      {
        question: "Can you create a dashboard from my existing data?",
        answer:
          "Yes, after reviewing the file formats, data structure, access requirements, and intended metrics.",
      },
      {
        question: "Can reports be updated automatically?",
        answer:
          "Automated refreshes are possible when the data source and hosting environment support them.",
      },
      {
        question: "Will analytics tell me exactly what to do?",
        answer:
          "Analytics can highlight patterns and support decisions, but conclusions depend on data quality, context, and interpretation.",
      },
    ],
    ctaLabel: "Discuss a Data Analytics Project",
    ctaHeading: "Need Clearer Visibility Into Your Business Data?",
    ctaDescription:
      "Tell us what data you currently track and the questions you want answered to plan a practical dashboard or reporting setup.",
    seo: {
      title: "Data Analytics Services & Business Dashboard Development",
      description:
        "Interactive business dashboards, data cleaning, KPI monitoring, and automated reporting services by Pixelytics Solutions.",
    },
  },
  {
    slug: "api-integration-maintenance",
    href: "/services/api-integration-maintenance",
    title: "API Integration & Maintenance",
    shortTitle: "API Integration & Maintenance",
    eyebrow: "API Integration & Website Maintenance",
    homeSummary:
      "Connect applications, integrate third-party services, and keep your digital products functional, updated, and dependable.",
    overviewDescription:
      "Connect websites and applications with payment providers, email platforms, databases, and external APIs—and keep your existing systems updated and reliable.",
    heroHeading: "Keep Your Digital Products Connected and Reliable",
    heroIntro:
      "Your website or application may need to communicate with payment providers, email platforms, databases, external services, or other business systems. It also needs ongoing attention as requirements and dependencies change. Pixelytics Solutions helps integrate supported systems and improve existing digital products.",
    suitableFor: [
      "Businesses With Existing Websites",
      "Teams Connecting Multiple Tools",
      "SaaS & Web App Owners",
      "Organizations Needing Reliable Support",
    ],
    offeringsTitle: "API Development & Integration",
    offerings: [
      { title: "REST API development" },
      { title: "Third-party API integration" },
      { title: "Frontend-to-backend connectivity" },
      { title: "Data exchange between supported systems" },
      { title: "API error handling and validation" },
      { title: "Authentication integration where required" },
    ],
    secondarySectionTitle: "Website Maintenance",
    secondaryItems: [
      { title: "Bug investigation and fixes" },
      { title: "Content and interface updates" },
      { title: "Dependency and framework updates" },
      { title: "Performance improvements" },
      { title: "Form and integration checks" },
      { title: "Deployment assistance" },
      { title: "Backup and recovery planning where supported" },
    ],
    processTitle: "How Technical Support Works",
    processSteps: [
      "Review the current system, codebase, and access permissions.",
      "Identify the integration requirement or issue clearly.",
      "Agree on scope, priorities, and technical feasibility.",
      "Implement, validate, and test changes safely.",
      "Deploy updates and confirm system stability.",
    ],
    callout: {
      title: "Support Process",
      body: "We first review the current system, identify the issue or requirement, and agree on the scope. Work is then prioritized based on impact, urgency, access, and technical feasibility.",
    },
    faqs: [
      {
        question: "Can you maintain a website developed by someone else?",
        answer:
          "Often, yes. We first review the codebase, hosting environment, documentation, and access permissions to assess the work.",
      },
      {
        question: "Do you provide emergency support?",
        answer:
          "Availability and response times must be agreed in advance. Emergency or out-of-hours support is not automatically included in standard maintenance.",
      },
      {
        question: "Can you integrate any third-party API?",
        answer:
          "Integration depends on API availability, documentation, permissions, pricing, and technical compatibility.",
      },
    ],
    ctaLabel: "Request Technical Support",
    ctaHeading: "Need Reliable Integrations or Ongoing Maintenance?",
    ctaDescription:
      "Tell us about your current website, application, or integration goals so we can review the scope and recommend practical next steps.",
    seo: {
      title: "API Integration & Website Maintenance Services",
      description:
        "REST API development, third-party API integrations, bug fixes, dependency updates, and website maintenance by Pixelytics Solutions.",
    },
  },
];

export function getServiceBySlug(slug: ServiceSlug): ServiceDefinition {
  const found = servicesList.find((s) => s.slug === slug);
  if (!found) {
    throw new Error(`Service not found: ${slug}`);
  }
  return found;
}
