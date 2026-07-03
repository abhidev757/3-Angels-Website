"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldAlert, Droplets, Leaf } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export default function EmpathyBlock() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="py-16 md:py-24 px-4 sm:px-6 md:px-16 lg:px-24 bg-white relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-40 -right-24 w-96 h-96 bg-brand-light rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-brand font-semibold tracking-wider uppercase text-xs md:text-sm mb-3 md:mb-4 block">The Hidden Truth</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4 md:mb-6 text-balance">
            Did You Know? <br />
            <span className="text-brand">The skin in your intimate area is 10x more absorbent.</span>
          </h2>
          <p className="text-base md:text-lg text-neutral-600 max-w-3xl mx-auto">
            What goes into your pad goes into your body. It's time to rethink what you're using every month.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center mt-8">
          {/* The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-neutral-50 rounded-3xl p-6 md:p-10 border border-neutral-100 shadow-sm relative group hover:shadow-md transition-shadow"
          >
            {/* CHANGED: Icon positioning for mobile */}
            <div className="absolute -top-6 left-6 md:-top-5 md:-left-5 bg-rose-100 text-rose-600 p-3 rounded-2xl shadow-sm transform group-hover:-rotate-6 transition-transform">
              <ShieldAlert className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3 md:mb-4 mt-2 md:mt-2">The Standard Pad Problem</h3>
            <p className="text-sm md:text-base text-neutral-600 mb-5 md:mb-6 leading-relaxed">
              Most conventional pads are made with <strong className="text-rose-700">plastics, synthetic fibers, and harsh bleaching agents</strong>. 
            </p>
            <ul className="space-y-3 md:space-y-4">
              {[
                "Linked to hormonal imbalances",
                "Can cause heavy bleeding and severe cramps",
                "Traps moisture leading to rashes and itching"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 min-w-5 flex justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1 md:mt-2" />
                  </div>
                  <span className="text-sm md:text-base text-neutral-700">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative mt-4 md:mt-0"
          >
            {/* Soft green/pink glowing orb */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-200 blur-3xl opacity-20 rounded-full pointer-events-none -z-10" />

            <div className="bg-brand/5 rounded-3xl p-6 md:p-10 border border-brand/10 shadow-sm relative backdrop-blur-sm group hover:shadow-lg transition-shadow">
              {/* CHANGED: Icon positioning for mobile */}
              <div className="absolute -top-6 left-6 md:-top-5 md:-left-5 bg-brand text-white p-3 rounded-2xl shadow-md transform group-hover:rotate-6 transition-transform">
                <Leaf className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-brand-dark mb-3 md:mb-4 mt-2 md:mt-2">The 3 Angels Solution</h3>
              <p className="text-sm md:text-base text-neutral-700 mb-5 md:mb-6 leading-relaxed">
                We created a <strong className="text-brand">chemical-free, breathable alternative</strong> designed to heal, not harm.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {[
                  "Ultra-thin soft cotton finish for zero friction",
                  "100% breathable to keep you dry and rash-free",
                  "Infused with 6 natural healing technologies"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 min-w-5 flex justify-center">
                      <Droplets className="w-4 h-4 text-brand" />
                    </div>
                    <span className="text-sm md:text-base text-neutral-800 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              {/* Organic shape, Parallax Image */}
              <div className="w-full relative h-48 md:h-56 mt-6 md:mt-8 rounded-[2rem] rounded-tr-[4rem] rounded-bl-[4rem] overflow-hidden shadow-md border border-brand/10 bg-brand-light">
                <motion.div style={{ y, scale: 1.1 }} className="absolute inset-0">
                  <Image 
                    src="/large-pads-nature-tilted.jpeg" 
                    alt="3 Angels natural sanitary pads on soil with green plants" 
                    fill 
                    className="object-cover" 
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}