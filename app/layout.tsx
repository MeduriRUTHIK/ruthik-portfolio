import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ruthik Sravanth | Software Developer Portfolio",
  description:
    "Explore the portfolio of Ruthik Sravanth, Computer Science graduate from KL University. Discover projects in software development, machine learning, data analytics and cloud computing.",

  keywords: [
    "Ruthik Sravanth",
    "Software Developer",
    "Computer Science Graduate",
    "Python Developer",
    "AWS",
    "Google Cloud",
    "Machine Learning",
    "Data Analytics",
    "Portfolio",
  ],

  authors: [{ name: "Ruthik Sravanth" }],

  openGraph: {
    title: "Ruthik Sravanth | Developer Portfolio",
    description:
      "Building meaningful technology through software, data and cloud computing.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children} <Analytics /></body>
    </html>
  );
}
