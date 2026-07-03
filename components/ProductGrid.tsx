"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const products = [
  { id: 1, name: "Daily Wear", size: "180mm", quantity: "30pcs", description: "Perfect for everyday freshness and light spotting.", image: "/large-pads-nature-bright.jpeg", popular: false },
  { id: 2, name: "Large Pads", size: "290mm", quantity: "12pcs", description: "Ideal for regular flow days with secure leak protection.", image: "/large-pads-stack.jpeg", popular: false },
  { id: 3, name: "XL Pads", size: "350mm", quantity: "10pcs", description: "Maximum coverage for heavy flow and peaceful nights.", image: "/xl-pads-front.jpeg", popular: false },
  { id: 4, name: "Starter Combo", size: "Mixed", quantity: "6-Pack Kit", description: "The complete kit to experience total period comfort.", image: "/combo-pack-angled.jpeg", popular: true },
];

const ProductCard = ({ product, index }: { product: any; index: number }) => (
  <div
    className={`relative bg-white rounded-3xl p-6 flex flex-col h-full border transition-all duration-300 ${
      product.popular
        ? "border-brand shadow-xl ring-2 ring-brand/5"
        : "border-neutral-200 shadow-sm"
    }`}
  >
    {product.popular && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-white px-4 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase shadow-md z-20">
        Best Seller
      </div>
    )}

    <div className="w-full aspect-square bg-pink-50/50 rounded-2xl mb-6 flex items-center justify-center p-4 relative overflow-hidden group">
      <Image
        src={product.image}
        alt={product.name}
        width={180}
        height={180}
        className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
      />
    </div>

    <div className="flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-neutral-900 mb-1">{product.name}</h3>
      <div className="flex items-center gap-2 mb-3 text-[11px] font-medium text-brand">
        <span className="bg-brand/10 px-2 py-0.5 rounded-md">{product.size}</span>
        <span className="bg-brand/10 px-2 py-0.5 rounded-md">{product.quantity}</span>
      </div>
      <p className="text-neutral-600 mb-6 text-sm flex-grow leading-snug">{product.description}</p>

      <a
        href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(
          `Hi 3 Angels! I am interested in ordering the ${product.name}.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
          product.popular
            ? "bg-green-500 text-white hover:bg-green-600 shadow-md"
            : "bg-green-50 text-green-700 hover:bg-green-500 hover:text-white"
        }`}
      >
        <MessageCircle className="w-4 h-4" />
        <span className="text-sm">Order on WhatsApp</span>
      </a>
    </div>
  </div>
);

export default function ProductGrid() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const cardAreaRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + products.length) % products.length);
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % products.length);
  }, []);

  useEffect(() => {
    const el = cardAreaRef.current;
    if (!el) return;

    let startX: number | null = null;

    const onTouchStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onTouchEnd   = (e: TouchEvent) => {
      if (startX === null) return;
      const delta = startX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
      startX = null;
    };
    const onMouseDown  = (e: MouseEvent) => { startX = e.clientX; };
    const onMouseUp    = (e: MouseEvent) => {
      if (startX === null) return;
      const delta = startX - e.clientX;
      if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
      startX = null;
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend",   onTouchEnd,   { passive: true });
    el.addEventListener("mousedown",  onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend",   onTouchEnd);
      el.removeEventListener("mousedown",  onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [goNext, goPrev]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden" id="products">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-4">
            Find Your Perfect Fit
          </h2>
          <p className="text-neutral-600 max-w-lg mx-auto">
            Rash-free, premium solutions for every flow.
          </p>
        </motion.div>
      </div>

      {/* ── Mobile: One-at-a-time Carousel ── */}
      <div className="md:hidden px-6">
        {/* Card slide area — swipe/drag target */}
        <div
          ref={cardAreaRef}
          className="relative overflow-hidden rounded-3xl select-none"
          style={{ minHeight: 480, cursor: "grab" }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="w-full"
            >
              <ProductCard product={products[current]} index={current} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between mt-6">
          {/* Prev button */}
          <button
            onClick={goPrev}
            aria-label="Previous product"
            className="w-10 h-10 rounded-full border border-neutral-200 bg-white shadow-sm flex items-center justify-center text-neutral-600 hover:border-brand hover:text-brand transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                aria-label={`Go to product ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-6 bg-brand" : "w-2 bg-neutral-300"
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={goNext}
            aria-label="Next product"
            className="w-10 h-10 rounded-full border border-neutral-200 bg-white shadow-sm flex items-center justify-center text-neutral-600 hover:border-brand hover:text-brand transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── Desktop: 4-column Grid ── */}
      <div className="hidden md:grid md:grid-cols-4 md:gap-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
          >
            <ProductCard product={product} index={index} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}