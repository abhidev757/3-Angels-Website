"use client";

import { motion, Variants } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Maria Jeneiffer",
    quote: "I didn't realize my pad was the problem. I thought it was just me until I switched to 3 Angels. Now my periods feel calmer, cleaner, and I don't dread them anymore.",
  },
  {
    name: "Tilagam",
    quote: "I didn't think a pad could heal me until now.",
  },
  {
    name: "Aditi, 21",
    quote: "I could go through the day without worrying about leaks.",
  },
  {
    name: "Sneha, 28",
    quote: "No rashes for the first time in years!",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Reviews() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-pink-50/50 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            What Women Are Saying
          </h2>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
            Real stories from women who switched to 3 Angels.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md border border-pink-100 transition-shadow h-full flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-neutral-700 italic flex-grow mb-6 leading-relaxed">
                "{review.quote}"
              </p>
              <p className="font-bold text-neutral-900 text-lg">
                {review.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
