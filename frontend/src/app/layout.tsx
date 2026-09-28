import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Consulting & Systems Architecture for Growing Businesses | Zovixe Digital Studio",
  description:
    "We build repeatable AI frameworks and automated systems for service-based businesses and startups. Eliminate operational bottlenecks in sales, onboarding, and support.",
  keywords: [
    "AI Consulting",
    "Systems Architecture",
    "Business Automation",
    "Workflow Optimization",
    "Zovixe Digital Studio",
  ],
  openGraph: {
    title: "AI Consulting & Systems Architecture for Growing Businesses | Zovixe Digital Studio",
    description:
      "We build repeatable AI frameworks and automated systems for service-based businesses and startups. Eliminate operational bottlenecks in sales, onboarding, and support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#FAFAF8] text-[#0A0A0A] font-sans min-h-screen antialiased selection:bg-[#F5C518] selection:text-black">
        {children}
      </body>
    </html>
  );
}
