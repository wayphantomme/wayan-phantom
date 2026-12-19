import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { buildMetadata, NOT_FOUND_DESCRIPTION, NOT_FOUND_TITLE } from "./lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
    path: "/",
    index: false,
    canonical: false,
  }),
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="lp">
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head">
          <h1>Page not found</h1>
          <p>{NOT_FOUND_DESCRIPTION}</p>
        </header>
        <Link className="lp-btn" href="/">
          Back to home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
