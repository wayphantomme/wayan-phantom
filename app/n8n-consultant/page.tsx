import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";
import { n8nConsultant } from "../data/seo-landings";
import {
  N8N_CONSULTANT_DESCRIPTION,
  N8N_CONSULTANT_TITLE,
  buildMetadata,
} from "../lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: N8N_CONSULTANT_TITLE,
    description: N8N_CONSULTANT_DESCRIPTION,
    path: "/n8n-consultant",
  }),
  keywords: n8nConsultant.keywords,
};

export default function N8nConsultantPage() {
  return <SeoLandingPage page={n8nConsultant} />;
}
