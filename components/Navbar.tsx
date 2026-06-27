"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function Navbar() {
  const whatsappUrl = "https://wa.me/91XXXXXXXXXX?text=Hi%203%20Angels!%20I%20would%20like%20to%20know%20more%20about%20ordering.";

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md z-50 flex items-center justify-between px-6 md:px-16 lg:px-24 border-b border-pink-100 shadow-sm">
      
      {/* Logo Section */}
      <a href="/" className="flex items-center">
        <div className="w-40 sm:w-48 h-16 relative flex items-center">
          <Image 
            src="/logo-croped.png" 
            alt="3 Angels Logo" 
            fill
            className="object-contain object-left" 
            priority
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.innerHTML = "<span class='font-bold text-2xl text-brand'>3 Angels</span>";
            }}
          />
        </div>
      </a>

      {/* CTA Section */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-brand hover:bg-brand-dark text-white font-medium px-6 py-2.5 rounded-full flex items-center gap-2 transition-colors shadow-sm hover:shadow-md"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Contact to Order</span>
        <span className="sm:hidden">Order</span>
      </a>
    </nav>
  );
}