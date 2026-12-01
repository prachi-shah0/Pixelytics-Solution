import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/lib/servicesData";

const service = getServiceBySlug("web-app-development");

export const metadata: Metadata = {
  title: service.seo.title,
  description: service.seo.description,
  alternates: { canonical: service.href },
};

export default function WebAppDevelopmentPage() {
  return <ServiceDetailTemplate service={service} />;
}
