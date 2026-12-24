import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "@/components/site/MotionProvider";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krish Ramani — Full Stack Developer",
  description:
    "Krish Ramani is a full stack developer from Mumbai building web, mobile and AI products with React, Next.js, Node.js and React Native. Smart India Hackathon 2025 winner.",
  keywords: [
    "Krish Ramani",
    "Full Stack Developer",
    "MERN Stack",
    "React Native",
    "Next.js",
    "Portfolio",
    "Smart India Hackathon",
    "Mumbai Developer",
  ],
  authors: [{ name: "Krish Ramani" }],
  creator: "Krish Ramani",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Krish Ramani — Full Stack Developer",
    description:
      "Full stack developer from Mumbai. Smart India Hackathon 2025 winner. Web, mobile and AI products built end to end.",
    type: "website",
    locale: "en_IN",
    siteName: "Krish Ramani — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krish Ramani — Full Stack Developer",
    description:
      "Full stack developer from Mumbai. Smart India Hackathon 2025 winner. Web, mobile and AI products built end to end.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05080f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
