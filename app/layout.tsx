import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: {
    default: "Builder by HotCode — AI Website Builder",
    template: "%s | Builder by HotCode",
  },
  description:
    "Build any website in under 60 seconds. Describe what you want and our AI generates a fully functional, production-ready website — no code, no templates, no waiting.",
  keywords: ["AI website builder", "no-code", "Next.js", "website generator", "HotCode"],
  openGraph: {
    title: "Builder by HotCode — AI Website Builder",
    description:
      "Build any website in under 60 seconds. Describe what you want and our AI generates a fully functional, production-ready website.",
    type: "website",
    url: "https://builder.hotcode.ai",
    siteName: "Builder by HotCode",
  },
  twitter: {
    card: "summary_large_image",
    title: "Builder by HotCode — AI Website Builder",
    description: "Build any website in under 60 seconds with AI.",
    creator: "@hotcodeai",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}