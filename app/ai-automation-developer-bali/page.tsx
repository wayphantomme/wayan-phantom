import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";
import { aiAutomationDeveloperBali } from "../data/seo-landings";
import {
  AI_AUTOMATION_DEVELOPER_BALI_DESCRIPTION,
  AI_AUTOMATION_DEVELOPER_BALI_TITLE,
  buildMetadata,
} from "../lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: AI_AUTOMATION_DEVELOPER_BALI_TITLE,
    description: AI_AUTOMATION_DEVELOPER_BALI_DESCRIPTION,
    path: "/ai-automation-developer-bali",
  }),
  keywords: aiAutomationDeveloperBali.keywords,
};

export default function AiAutomationDeveloperBaliPage() {
  return <SeoLandingPage page={aiAutomationDeveloperBali} />;
}
