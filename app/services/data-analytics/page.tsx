import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/servicesData";

const service = getServiceBySlug("data-analytics");

export const metadata: Metadata = {
  title: service.seo.title,
  description: service.seo.description,
  alternates: { canonical: service.href },
};

export default function DataAnalyticsPage() {
  return <ServiceDetailTemplate service={service} />;
}
