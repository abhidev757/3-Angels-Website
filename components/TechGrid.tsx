"use client";

import { motion, Variants } from "framer-motion";
import { Wind, Activity, Magnet, ShieldPlus, Dna, Sparkles } from "lucide-react";
import Image from "next/image";

const technologies = [
  {
    icon: <Wind className="w-6 h-6" />,
    title: "Anion",
    description: "Kills bacteria, removes odor, and ensures enhanced hygiene throughout the day.",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Far-IR",
    description: "Promotes blood circulation and strengthens metabolism to ease discomfort.",
  },
  {
    icon: <Magnet className="w-6 h-6" />,
    title: "Magnetic",
    description: "Relieves menstrual discomfort and reduces stress naturally.",
  },
  {
    icon: <ShieldPlus className="w-6 h-6" />,
    title: "Nano Silver",
    description: "Bactericidal and bacteriostatic properties that strengthen immunity.",
  },
  {
    icon: <Dna className="w-6 h-6" />,
    title: "Chitin",
    description: "A powerful anti-microbial agent that rejuvenates cells.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Taxus",
    description: "Provides antioxidant and anti-inflammatory benefits.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, rotateX: -30 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function TechGrid() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-pink-50 relative overflow-hidden perspective-1000">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand font-semibold tracking-wider uppercase text-sm mb-4 block">The Science of Comfort</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
            6 Advanced Natural Technologies
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Our pads go beyond basic absorption. Each layer is chosen with purpose, working in harmony to soothe, protect, and restore balance to your body.
          </p>
        </motion.div>

        {/* Premium Layer Reveal Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl mx-auto rounded-[3rem] shadow-2xl border border-white/60 mb-20 overflow-hidden bg-white group p-4 md:p-8"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-50 to-brand-light/30 opacity-50 z-0" />
          
          <div className="relative z-10 w-full rounded-2xl overflow-hidden border border-neutral-100 shadow-inner bg-white/50 backdrop-blur-sm">
            <Image 
              src="/xl-pads-layers.jpeg" 
              alt="3 Angels 6-layer pad technology diagram" 
              width={800} 
              height={800} 
              className="w-full h-auto object-cover mix-blend-multiply opacity-90 transition-opacity group-hover:opacity-100 duration-500" 
            />
            
            {/* Animated High-Tech Scanner Line */}
            <motion.div 
              className="absolute left-0 right-0 h-1 bg-brand shadow-[0_0_15px_3px_rgba(225,29,72,0.5)] z-20 opacity-70"
              animate={{ 
                top: ["0%", "100%", "0%"]
              }}
              transition={{
                duration: 4,
                ease: "linear",
                repeat: Infinity
              }}
            />
            
            {/* Glowing Aura overlay */}
            <div className="absolute inset-0 bg-brand/5 group-hover:bg-transparent transition-colors duration-700 pointer-events-none z-10" />
          </div>
        </motion.div>

        {/* 3D Unfolding Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative"
          style={{ perspective: "1000px" }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-8 rounded-3xl shadow-sm border border-pink-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-brand/30 group"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand text-brand group-hover:text-white transition-all duration-500 transform group-hover:rotate-12 group-hover:scale-110 shadow-sm">
                {tech.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-brand transition-colors">{tech.title}</h3>
              <p className="text-neutral-600 leading-relaxed group-hover:text-neutral-800 transition-colors">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
