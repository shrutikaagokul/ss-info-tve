import type { Metadata } from "next";
import { Inter, Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SS Info TVE | Tamil Nadu's Premier Television & Digital Media Promotion Company",
  description:
    "Showcasing excellence through television media. Helping businesses, educational institutions, hospitals, industries, and organizations build credibility and visibility through professional television features and promotional broadcasting across Tamil Nadu.",
  keywords: [
    "television & digital media promotion",
    "TV advertising Tamil Nadu",
    "business promotion TV",
    "SS Info TVE",
    "television broadcasting",
    "media promotion company",
  ],
  openGraph: {
    title: "SS Info TVE | Television & Digital Media Promotion & Broadcasting",
    description:
      "3500+ clients featured across 15+ TV channels. Tamil Nadu's leading television media promotion partner.",
    type: "website",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-obsidian text-signal-white font-[family-name:var(--font-inter)] relative">
        <AnalyticsTracker />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
