"use client";

import { motion, Variants } from "framer-motion";
import { Star } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const reviews = [
  {
    name: "Maria Jeneiffer",
    quote:
      "I didn't realize my pad was the problem. I thought it was just me until I switched to 3 Angels. Now my periods feel calmer, cleaner, and I don't dread them anymore.",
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Each card is exactly 100vw wide, so scrollLeft = index * window.innerWidth
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateActive = () => {
      const cardWidth = el.clientWidth;
      if (!cardWidth) return;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(idx, reviews.length - 1)));
    };

    // Use rAF to ensure the layout has settled before reading dimensions
    const raf = requestAnimationFrame(updateActive);
    el.addEventListener("scroll", updateActive, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", updateActive);
    };
  }, []);

  const scrollToCard = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    // Each card is exactly el.clientWidth (100vw) wide
    el.scrollTo({ left: el.clientWidth * index, behavior: "smooth" });
  };

  return (
    // w-full + overflow-x-hidden ensures nothing bleeds beyond viewport width
    <section className="w-full overflow-x-hidden py-16 md:py-24 bg-pink-50/50 relative">

      {/* ══ Heading (shared) ══ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 md:mb-16 px-6 md:px-16 lg:px-24"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
          What Women Are Saying
        </h2>
        <p className="text-base md:text-lg text-neutral-500 max-w-2xl mx-auto">
          Real stories from women who switched to 3 Angels.
        </p>
      </motion.div>

      {/* ══ Mobile: swipeable horizontal carousel ══ */}
      <div className="md:hidden">
        {/*
          The scroll strip:
          - w-full keeps it within viewport
          - overflow-x-auto enables scrolling
          - snap-x snap-mandatory for snapping per card
          - No extra wrapper needed; section already has overflow-x-hidden
        */}
        {/*
          Each card is exactly 100vw wide with snap-start.
          No gap, no horizontal padding on the container.
          One card fills the full screen per swipe.
        */}
        <div
          ref={scrollRef}
          style={{ scrollSnapType: "x mandatory" }}
          className="flex w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {reviews.map((review, index) => (
            <div
              key={index}
              style={{ scrollSnapAlign: "start", width: "100vw", flexShrink: 0 }}
              className="px-5 pb-4 pt-2"
            >
              {/* Inner card — auto height so it never overflows the section */}
              <div className="bg-white rounded-3xl p-7 shadow-md border border-pink-100 flex flex-col">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-neutral-700 italic mb-6 leading-relaxed text-base">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="font-bold text-neutral-900 text-base">
                  {review.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-3 px-6">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === i ? "w-6 bg-pink-500" : "w-2 bg-pink-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ══ Desktop: animated grid ══ */}
      <div className="hidden md:block max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-8 md:px-16 lg:px-24 items-start"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md border border-pink-100 transition-shadow duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-neutral-700 italic flex-grow mb-6 leading-relaxed">
                &ldquo;{review.quote}&rdquo;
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