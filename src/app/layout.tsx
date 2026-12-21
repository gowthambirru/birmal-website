import { readFileSync } from "node:fs";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { origin } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { BRAND_CONFIG } from "@/config/brand";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Inline this local script at export time. Motion must work before React hydrates,
// even if a device cannot download the application chunks.
const motion = readFileSync("src/lib/site-motion.js", "utf8");

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico` },
      { url: `${basePath}/favicon.png`, type: "image/png" },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  authors: [{ name: BRAND_CONFIG.companyLegalName }],
  robots: { googleBot: { "max-image-preview": "large" } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motion }} />
      </head>
      <body className="font-sans antialiased bg-brand-canvas text-brand-pine min-h-screen flex flex-col selection:bg-brand-emerald selection:text-white">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
