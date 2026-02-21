import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infinityalgoacademy.net"),
  title: "Gold One MT4 - Professional Gold Trading Indicator | InfinityAlgo Academy",
  description: "Gold One MT4 is a professional gold trading indicator for MetaTrader 4. Over 20 years of experience in Forex market with advanced algorithms for gold trading. Get 25% discount now!",
  keywords: ["Gold One MT4", "Gold Trading", "Forex", "MetaTrader 4", "Trading Indicator", "Gold Robot", "XAUUSD", "InfinityAlgo Academy"],
  authors: [{ name: "InfinityAlgo Academy" }],
  icons: {
    icon: "/gold-coin.png",
    apple: "/gold-coin.png",
  },
  openGraph: {
    title: "Gold One MT4 - Professional Gold Trading Indicator",
    description: "Over 20 years of experience in Forex market with advanced algorithms for gold trading. Get 25% discount now!",
    url: "https://infinityalgoacademy.net",
    siteName: "InfinityAlgo Academy",
    type: "website",
    images: [
      {
        url: "/gold-coin.png",
        width: 1200,
        height: 630,
        alt: "Gold One MT4",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gold One MT4 - Professional Gold Trading Indicator",
    description: "Over 20 years of experience in Forex market with advanced algorithms for gold trading.",
    images: ["/gold-coin.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${cairo.variable} antialiased bg-white text-foreground`}
        style={{ fontFamily: "var(--font-cairo), system-ui, sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
