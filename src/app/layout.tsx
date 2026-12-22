import type { Metadata } from "next";
import { Inter_Tight, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ppweb-flax.vercel.app"),
  title: "TGI — Great Obuzome | AI Automation & GTM Engineer",
  description:
    "AI Automation & GTM Engineer helping logistics, freight, and B2B teams generate qualified opportunities, automate sales workflows, and eliminate manual ops using Clay, n8n, Claude, Apollo, and HubSpot.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  keywords: [
    "GTM engineer",
    "Clay enrichment",
    "n8n automation",
    "cold outbound",
    "lead generation",
    "outbound automation",
    "AI agents",
    "TGI",
  ],
  authors: [{ name: "Great Obuzome", url: "https://ppweb-flax.vercel.app/" }],
  openGraph: {
    title: "TGI — Great Obuzome | AI Automation & GTM Engineer",
    description: "I build the systems that fill your pipeline.",
    siteName: "TGI",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TGI — Great Obuzome | AI Automation & GTM Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TGI — Great Obuzome | AI Automation & GTM Engineer",
    description: "I build the systems that fill your pipeline.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${geistMono.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F7F1DB] text-[#050409] font-sans antialiased selection:bg-[#1F4633] selection:text-[#F7F1DB]">
        {children}
      </body>
    </html>
  );
}
