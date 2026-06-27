import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "3 Angels | Premium Sanitary Pads",
  description: "End Period Discomfort. Experience Rash-Free, Cramp-Relieving Comfort with India's First 6-Tech Natural Sanitary Pad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} font-sans h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-pink-50 text-neutral-900 overflow-x-hidden">
        <Navbar />
        <div className="pt-20 flex-grow">
          {children}
        </div>
        <WhatsAppFAB />
      </body>
    </html>
  );
}
