import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NusaMarket — Marketplace Indonesia Terpercaya",
    template: "%s | NusaMarket",
  },
  description:
    "Platform marketplace multi-seller terpercaya di Indonesia. Temukan produk berkualitas dari ribuan penjual dengan harga terbaik.",
  keywords: ["marketplace", "ecommerce", "toko online", "belanja online", "NusaMarket", "Indonesia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
