import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Consulting, Systems Architecture & FDE for Growing Brands | Zovixe Digital Studio",
  description:
    "We build repeatable AI frameworks & automated systems for service-based brands and startups. Eliminate operational bottlenecks in sales, onboarding, and support.",
  keywords: [
    "AI Consulting",
    "Systems Architecture",
    "Business Automation",
    "Workflow Optimization",
    "Zovixe Digital Studio",
    "Forward Deployed Engineer",
    "Website Development",
  ],
  icons: {
    icon: '/images/zovixe-icon.webp',
    shortcut: '/images/zovixe-icon.webp',
    apple: '/images/zovixe-icon.webp',
  },
  openGraph: {
    title: "AI Consulting, Systems Architecture & FDE for Growing Businesses | Zovixe Digital Studio",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAFAF8] text-[#0A0A0A] font-sans min-h-screen antialiased selection:bg-[#F5C518] selection:text-black">
        {children}
      </body>
    </html>
  );
}
