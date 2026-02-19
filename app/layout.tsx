import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Artisan | Handcrafted Sourdough & Pastries",
  description: "Experience the aromatic warmth of stone-baked sourdough, flaky golden pastries, and artisanal coffee in a rustic-premium setting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-walnut-900 bg-buttermilk-50 selection:bg-gold-200 selection:text-walnut-900">
        {children}
      </body>
    </html>
  );
}
