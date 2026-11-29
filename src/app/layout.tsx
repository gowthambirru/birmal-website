import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { MotionProvider } from "@/components/MotionProvider";
import { BRAND_CONFIG } from "@/config/brand";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL("https://birmal.in"),
  title: `${BRAND_CONFIG.name} | Strong Concentrated Floor Cleaner — Pine Fresh`,
  description:
    "BIRMAL Concentrated Floor Cleaner by Birrumalae Pharma, Hyderabad. 2 caps in 5 litres clean marble, granite, and tiles with zero sticky residue and lasting pine freshness.",
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico` },
      { url: `${basePath}/favicon.png`, type: "image/png" },
    ],
    apple: `${basePath}/apple-touch-icon.png`,
  },
  keywords: [
    "BIRMAL",
    "Floor Cleaner",
    "Concentrated Floor Cleaner",
    "Pine Floor Cleaner",
    "Birrumalae Pharma",
    "Hyderabad Floor Cleaner",
    "Marble Safe Cleaner",
    "Granite Floor Cleaner India",
  ],
  authors: [{ name: BRAND_CONFIG.companyLegalName }],
  openGraph: {
    title: "BIRMAL Concentrated Floor Cleaner — Pine Fresh",
    description: "Two caps. Five litres. Mirror-clean marble, granite & tile floors.",
    url: "https://birmal.in",
    siteName: "BIRMAL Official Website",
    images: [
      {
        url: "/images/lifestyle/hero-living-mop.webp",
        width: 1200,
        height: 896,
        alt: "BIRMAL Pine Fresh Concentrated Floor Cleaner",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-brand-canvas text-brand-pine min-h-screen flex flex-col selection:bg-brand-emerald selection:text-white">
        <MotionProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
