"use client";

import { motion } from "framer-motion";
import { Leaf, Feather, Wind, Recycle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-pink-50 flex flex-col md:flex-row items-center justify-between overflow-hidden">
      
      {/* Left Column - Text Content */}
      <div className="w-full md:w-[45%] px-6 md:px-16 lg:px-24 pt-32 md:pt-0 pb-12 z-20 flex flex-col justify-center min-h-[50vh]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        >
          {/* Top Badge */}
          <div className="inline-block bg-brand text-white px-6 py-2 rounded-full text-xs md:text-sm font-bold tracking-wider mb-8 shadow-md">
            INDIA'S FIRST 6-TECH SOFT COTTON FINISH
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-brand leading-[1.1] mb-8 tracking-tight">
            CARE, <br />
            COMFORT, <br />
            CONFIDENT.
          </h1>

          {/* 4 Key Values Grid */}
          <div className="grid grid-cols-2 gap-6 mb-12 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center text-brand">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-neutral-800 font-medium text-lg">Natural</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center text-brand">
                <Feather className="w-5 h-5" />
              </div>
              <span className="text-neutral-800 font-medium text-lg">Comfortable</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center text-brand">
                <Wind className="w-5 h-5" />
              </div>
              <span className="text-neutral-800 font-medium text-lg">Breathable</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-brand/30 flex items-center justify-center text-brand">
                <Recycle className="w-5 h-5" />
              </div>
              <span className="text-neutral-800 font-medium text-lg">Eco-friendly</span>
            </div>
          </div>

          {/* CTA Button */}
          <a 
            href="#products"
            className="inline-block bg-brand hover:bg-brand-dark text-white font-bold text-lg px-10 py-4 rounded-full shadow-xl transition-all transform hover:-translate-y-1 hover:shadow-brand/30"
          >
            Explore Products
          </a>
        </motion.div>
      </div>

      {/* Right Column - Group Image */}
      <div className="w-full md:w-[55%] h-[50vh] md:h-screen relative z-10 overflow-hidden">
        
        {/* Desktop Gradient Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-[35%] bg-gradient-to-r from-pink-50 via-pink-50/60 to-transparent z-20 md:block hidden" />
        
        {/* Mobile Gradient Mask */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pink-50 via-pink-50/60 to-transparent z-20 md:hidden block" />

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image 
            src="/hero-bg.png" 
            alt="Happy women confident with 3 Angels"
            fill
            className="object-cover object-right-bottom"
            priority
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </motion.div>
      </div>

      {/* The Wave - Fills with white to match the next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30">
        <svg 
          className="relative block w-full h-[60px] md:h-[120px]" 
          data-name="Layer 1" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.3,195.3,101.9,239.38,89.9,282.88,71.18,321.39,56.44Z" 
            className="fill-white"
          />
        </svg>
      </div>

    </section>
  );
}