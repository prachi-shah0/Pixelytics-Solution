import { permanentRedirect } from "next/navigation";

export default function LegacyAiSolutionsRedirect() {
  permanentRedirect("/services/ai-solutions");
}
