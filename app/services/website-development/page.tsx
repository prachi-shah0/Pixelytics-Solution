import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/servicesData";

const service = getServiceBySlug("website-development");

export const metadata: Metadata = {
  title: service.seo.title,
  description: service.seo.description,
  alternates: { canonical: service.href },
};

export default function WebsiteDevelopmentPage() {
  return <ServiceDetailTemplate service={service} />;
}
