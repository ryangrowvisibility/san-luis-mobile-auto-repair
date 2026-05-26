import type { Metadata } from "next";
import { Anton, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "San Luis Mobile Auto Repair | 24/7 Mobile Mechanic — San Luis Obispo",
  description:
    "Central Coast's 24/7 mobile mechanic. We come to you — diagnostics, brakes, transmission and oil changes on-site in San Luis Obispo. 4.9 stars across 147 reviews. No tow required.",
  openGraph: {
    title: "San Luis Mobile Auto Repair | 24/7 Mobile Mechanic",
    description:
      "We come to you anywhere on the Central Coast, 24/7. 4.9 stars, 147 reviews. Skip the tow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
