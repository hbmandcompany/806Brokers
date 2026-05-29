import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { playfair, dmMono, dmSans } from "@/lib/fonts";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "806 Brokers — Proprietary Trading Firm",
    template: "%s | 806 Brokers",
  },
  description:
    "806 Brokers is a proprietary trading firm and general partnership operating systematic strategies on firm capital. Models stored on floppydisk.cc, backtested on general.exchange, executed via Interactive Brokers.",
  metadataBase: new URL("https://806broker.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmMono.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-background-primary">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
