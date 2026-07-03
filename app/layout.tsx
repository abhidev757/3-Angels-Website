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
      // Removed h-full here so the document can grow naturally
      className={`${inter.variable} font-sans antialiased scroll-smooth overflow-x-hidden w-full`}
    >
      {/* Removed overflow-x-hidden and min-h-full to restore native browser scrolling context */}
      <body className="flex flex-col bg-pink-50 text-neutral-900 overflow-x-hidden">
        
        <Navbar />
        
        {/* The pt-20 here perfectly offsets your h-20 fixed Navbar */}
        <div className="flex-grow">
          {children}
        </div>
        
        <WhatsAppFAB />
        
      </body>
    </html>
  );
}