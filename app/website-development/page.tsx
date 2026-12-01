import { permanentRedirect } from "next/navigation";

export default function LegacyWebsiteDevelopmentRedirect() {
  permanentRedirect("/services/website-development");
}
