import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FirstPlace — We Drive Growth to Your Business",
  description:
    "Unlock your brand's potential with our proven marketing expertise. From strategy to execution, we drive growth.",
  keywords: [
    "marketing agency",
    "web design",
    "brand strategy",
    "growth marketing",
    "FirstPlace",
  ],
  openGraph: {
    title: "FirstPlace — We Drive Growth to Your Business",
    description:
      "Unlock your brand's potential with our proven marketing expertise. From strategy to execution, we drive growth.",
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
