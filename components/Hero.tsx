"use client";

import { motion } from "framer-motion";
import { Leaf, Feather, Wind, Recycle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-pink-50 overflow-hidden flex items-start md:items-center">

      {/* Background Image Container */}
      <div className="absolute inset-0 md:left-auto md:right-0 md:w-[55%] z-0 h-full">
        
        {/* Mobile Gradient Overlay - Softening the image area to guarantee clean text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-50/10 via-pink-50/50 to-pink-50/90 md:hidden z-10" />
        
        {/* Desktop Gradient Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-32 lg:w-48 bg-gradient-to-r from-pink-50 via-pink-50/80 to-transparent hidden md:block z-10" />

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
            className="object-cover object-[center_25%] md:object-right-bottom"
            priority
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </motion.div>
      </div>

      {/* Content Layer */}
      <div className="relative z-20 w-full flex flex-col md:flex-row min-h-screen">
        
        {/* Text Column - Added min-h-screen and flex-col to allow pushing items to bottom */}
        <div className="w-full md:w-[50%] lg:w-[45%] px-6 md:px-16 lg:px-24 pt-28 md:pt-28 pb-36 md:pb-12 flex flex-col justify-start md:justify-center min-h-screen">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="flex flex-col flex-grow md:flex-grow-0"
          >
            {/* Top Badge */}
            <div className="inline-block bg-brand text-white px-4 md:px-6 py-2 rounded-full text-[10px] md:text-sm font-bold tracking-wider mb-5 md:mb-8 shadow-md w-fit">
              INDIA'S FIRST 6-TECH SOFT COTTON FINISH
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-brand leading-[1.1] mb-6 md:mb-8 tracking-tight">
              CARE, <br />
              COMFORT, <br />
              CONFIDENT.
            </h1>

            {/* 4 Key Values Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-12 max-w-md">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-brand/30 bg-white/70 backdrop-blur-sm flex items-center justify-center text-brand shrink-0 shadow-sm">
                  <Leaf className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-neutral-900 font-bold md:font-medium text-sm md:text-lg">Natural</span>
              </div>
              
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-brand/30 bg-white/70 backdrop-blur-sm flex items-center justify-center text-brand shrink-0 shadow-sm">
                  <Feather className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-neutral-900 font-bold md:font-medium text-sm md:text-lg">Comfortable</span>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-brand/30 bg-white/70 backdrop-blur-sm flex items-center justify-center text-brand shrink-0 shadow-sm">
                  <Wind className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-neutral-900 font-bold md:font-medium text-sm md:text-lg">Breathable</span>
              </div>

              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-brand/30 bg-white/70 backdrop-blur-sm flex items-center justify-center text-brand shrink-0 shadow-sm">
                  <Recycle className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <span className="text-neutral-900 font-bold md:font-medium text-sm md:text-lg">Eco-friendly</span>
              </div>
            </div>

            {/* CTA Button Wrapper - Pushed to the bottom using mt-auto on mobile */}
            <div className="mt-auto md:mt-0 pt-8 md:pt-0 w-full flex justify-center md:justify-start z-30">
              <a
                href="#products"
                className="inline-block bg-brand hover:bg-brand-dark text-white font-bold text-base md:text-lg px-8 md:px-10 py-3.5 md:py-4 rounded-full shadow-xl transition-all transform hover:-translate-y-1 hover:shadow-brand/30 w-[90%] md:w-fit text-center"
              >
                Explore Products
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Wave Bottom Section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30">
        <svg
          className="relative block w-full h-[40px] md:h-[120px]"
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
