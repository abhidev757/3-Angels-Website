"use client";

import { motion, Variants } from "framer-motion";
import { Wind, Activity, Magnet, ShieldPlus, Dna, Sparkles } from "lucide-react";
import Image from "next/image";

const technologies = [
  { icon: <Wind className="w-5 h-5" />, title: "Anion", description: "Kills bacteria, removes odor, and ensures enhanced hygiene." },
  { icon: <Activity className="w-5 h-5" />, title: "Far-IR", description: "Promotes blood circulation and strengthens metabolism." },
  { icon: <Magnet className="w-5 h-5" />, title: "Magnetic", description: "Relieves menstrual discomfort and reduces stress naturally." },
  { icon: <ShieldPlus className="w-5 h-5" />, title: "Nano Silver", description: "Bactericidal properties that strengthen immunity." },
  { icon: <Dna className="w-5 h-5" />, title: "Chitin", description: "A powerful anti-microbial agent that rejuvenates cells." },
  { icon: <Sparkles className="w-5 h-5" />, title: "Taxus", description: "Provides antioxidant and anti-inflammatory benefits." },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function TechGrid() {
  return (
    <section className="py-16 px-3 sm:px-6 md:px-16 lg:px-24 bg-pink-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-brand font-semibold tracking-wider uppercase text-[10px] md:text-sm mb-2 block">The Science of Comfort</span>
          <h2 className="text-2xl md:text-4xl font-bold text-neutral-900 mb-4">6 Advanced Natural Technologies</h2>
        </motion.div>

        {/* Premium Layer Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-2xl mx-auto rounded-3xl shadow-xl border border-white/60 mb-12 overflow-hidden bg-white p-3"
        >
          <div className="relative z-10 w-full rounded-2xl overflow-hidden border border-neutral-100 shadow-inner bg-white/50">
            <Image 
              src="/xl-pads-layers.jpeg" 
              alt="3 Angels 6-layer pad technology diagram" 
              width={600} 
              height={400} 
              className="w-full h-auto object-cover mix-blend-multiply opacity-90" 
            />
            <motion.div 
              className="absolute left-0 right-0 h-1 bg-brand shadow-[0_0_10px_2px_rgba(225,29,72,0.3)] z-20 opacity-70"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, ease: "linear", repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* 2-Column Mobile Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="w-full overflow-hidden grid grid-cols-2 gap-3"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-pink-100 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-brand/10 flex items-center justify-center mb-3 md:mb-6 group-hover:bg-brand text-brand group-hover:text-white transition-all duration-300 shadow-sm">
                {tech.icon}
              </div>
              <h3 className="text-sm md:text-xl font-bold text-neutral-900 mb-1 md:mb-3 group-hover:text-brand transition-colors">{tech.title}</h3>
              <p className="text-[10px] md:text-base text-neutral-600 leading-snug md:leading-relaxed group-hover:text-neutral-800 transition-colors">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}