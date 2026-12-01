import { permanentRedirect } from "next/navigation";

export default function LegacyDataAnalyticsRedirect() {
  permanentRedirect("/services/data-analytics");
}
