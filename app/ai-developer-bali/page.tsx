import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";
import { aiDeveloperBali } from "../data/seo-landings";
import {
  AI_DEVELOPER_BALI_DESCRIPTION,
  AI_DEVELOPER_BALI_TITLE,
  buildMetadata,
} from "../lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: AI_DEVELOPER_BALI_TITLE,
    description: AI_DEVELOPER_BALI_DESCRIPTION,
    path: "/ai-developer-bali",
  }),
  keywords: aiDeveloperBali.keywords,
};

export default function AiDeveloperBaliPage() {
  return <SeoLandingPage page={aiDeveloperBali} />;
}
