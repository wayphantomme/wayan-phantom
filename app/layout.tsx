import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";
import ChatBot from "./components/ChatBot";
import ServiceWorkerRegister from "./components/ServiceWorkerRegister";
import {
  SITE_URL,
  SITE_TITLE,
  SITE_DESCRIPTION,
  DEFAULT_OG,
  SITE_NAME,
} from "./lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif",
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
    "Wayan Phantom",
  ],
  authors: [{ name: "Wayan Phantom Megaditha", url: SITE_URL }],
  creator: "Wayan Phantom Megaditha",
  publisher: SITE_NAME,
  applicationName: "Phantom Auto",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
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
    title: "Phantom Auto",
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
        url: DEFAULT_OG,
        width: 1200,
        height: 630,
        alt: "Wayan Phantom — AI Automation Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  verification: {
    google: "v_hcogwAiOAUiNeZjCPJvy5JGGU38WsAUJ4gOFc70ZI",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${newsreader.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#111111]">
        {children}
        <ChatBot />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
