import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollBar from "@/components/ScrollBar";
import BackToTop from "@/components/BackToTop";
import { siteConfig } from "@/lib/siteConfig";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Pixelytics Solutions | Website Development, AI Solutions & Data Analytics",
    template: "%s | Pixelytics Solutions",
  },
  description:
    "Pixelytics Solutions builds modern websites, custom web applications, AI automation workflows, and data analytics dashboards for businesses in India and international markets.",
  keywords: [
    "Website Development Services",
    "Custom Web Application Development",
    "AI Solutions and Automation",
    "Data Analytics Services",
    "Business Dashboard Development",
    "API Integration Services",
    "Website Development in Ahmedabad",
    "Pixelytics Solutions",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icons/pixelytics-favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/pixelytics-favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/pixelytics-favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/pixelytics-favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/icons/pixelytics-favicon-180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/icons/pixelytics-favicon-32.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "Pixelytics Solutions | Building Digital Experiences. Enabling Smarter Growth.",
    description:
      "Modern website development, custom web applications, AI solutions, and data analytics dashboards tailored around your business requirements.",
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixelytics Solutions | Web Development, AI Solutions & Data Analytics",
    description:
      "Building Digital Experiences. Enabling Smarter Growth. Practical technology solutions for startups and growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description:
      "Independent digital solutions and technology business specializing in website development, custom web applications, AI solutions, data analytics, and API integrations.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
    ...(siteConfig.socials.length > 0
      ? { sameAs: siteConfig.socials.map((s) => s.href) }
      : {}),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-warm text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ScrollBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
