import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";

import "./styles/base.css";
import "./styles/counsel.css";
import "./styles/reading.css";
import "./styles/sections.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nīti — Ancient counsel for modern life",
  description:
    "Bring a life question and receive calm, practical guidance through the Bhagavad Gita and Kautilya's Arthashastra, powered by Gemini.",
};

export const viewport: Viewport = {
  themeColor: "#f5efe3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${devanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
