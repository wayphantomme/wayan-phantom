import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ChatBot from "./components/ChatBot";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import {
  SITE_URL,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  OG_ALT,
} from "./lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  verification: {
    google: "v_hcogwAiOAUiNeZjCPJvy5JGGU38WsAUJ4gOFc70ZI",
  },
  keywords: [
    "AI automation specialist",
    "n8n expert",
    "Make.com automation",
    "Zapier AI",
    "GoHighLevel automation",
    "CRM automation",
    "founder automation",
    "workflow automation Bali",
    "AI Automation Developer in Bali",
    "n8n developer Bali",
    "n8n expert Bali",
    "AI automation specialist Bali",
    "automation freelancer Bali",
    "Wayan Phantom",
  ],
  authors: [{ name: "Wayan Phantom Megaditha", url: SITE_URL }],
  creator: "Wayan Phantom Megaditha",
  publisher: SITE_NAME,
  applicationName: "Wayan Phantom Megaditha",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Wayan Phantom",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/twitter-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        <ChatBot />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
