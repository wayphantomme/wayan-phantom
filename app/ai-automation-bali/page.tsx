import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";
import { aiAutomationBali } from "../data/seo-landings";
import {
  AI_AUTOMATION_BALI_DESCRIPTION,
  AI_AUTOMATION_BALI_TITLE,
  buildMetadata,
} from "../lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: AI_AUTOMATION_BALI_TITLE,
    description: AI_AUTOMATION_BALI_DESCRIPTION,
    path: "/ai-automation-bali",
  }),
  keywords: aiAutomationBali.keywords,
};

export default function AiAutomationBaliPage() {
  return <SeoLandingPage page={aiAutomationBali} />;
}
