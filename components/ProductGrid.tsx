"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Daily Wear",
    size: "180mm",
    quantity: "30pcs",
    description: "Perfect for everyday freshness and light spotting.",
    image: "/daily-pads.jpeg",
    popular: false,
  },
  {
    id: 2,
    name: "Large Pads",
    size: "290mm",
    quantity: "12pcs",
    description: "Ideal for regular flow days with secure leak protection.",
    image: "/large-pads-stack.jpeg",
    popular: false,
  },
  {
    id: 3,
    name: "XL Pads",
    size: "350mm",
    quantity: "10pcs",
    description: "Maximum coverage for heavy flow and peaceful nights.",
    image: "/xl-pads-front.jpeg",
    popular: false,
  },
  {
    id: 4,
    name: "Starter Combo Pack",
    size: "Mixed",
    quantity: "3 Large, 2 XL, 1 Daily",
    description: "The complete kit to experience total period comfort.",
    image: "/combo-pack-angled.jpeg",
    popular: true,
  },
];

const ProductCard = ({ product, index }: { product: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative bg-white rounded-3xl p-6 flex flex-col h-full group transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-brand/10 ${
        product.popular 
          ? "border-2 border-brand shadow-xl ring-4 ring-brand/5" 
          : "border border-neutral-200 shadow-sm hover:border-brand/30"
      }`}
    >
      {product.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-brand text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-md z-20">
          Best Seller
        </div>
      )}

      {/* Dynamic Image Container */}
      <div className="w-full aspect-square bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-50 via-white to-pink-50/20 rounded-2xl mb-6 flex items-center justify-center p-4 relative overflow-hidden">
        
        {/* Warm glow on hover */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand blur-3xl opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none" />
        
        <Image 
          src={product.image} 
          alt={product.name} 
          width={180} 
          height={180} 
          className="z-10 object-contain mix-blend-multiply drop-shadow-lg transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-neutral-900 group-hover:text-brand transition-colors">{product.name}</h3>
        </div>
        
        <div className="flex items-center gap-2 mb-4 text-sm font-medium text-brand">
          <span className="bg-brand/10 px-2 py-1 rounded-md">{product.size}</span>
          <span className="bg-brand/10 px-2 py-1 rounded-md">{product.quantity}</span>
        </div>

        <p className="text-neutral-600 mb-8 text-sm flex-grow">
          {product.description}
        </p>

        <a 
          href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hi 3 Angels! I am interested in ordering the ${product.name}. Can you share the details?`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
            product.popular 
              ? "bg-green-500 text-white hover:bg-green-600 shadow-md hover:shadow-green-500/30" 
              : "bg-green-50 text-green-700 hover:bg-green-500 hover:text-white border border-green-200 hover:border-transparent hover:shadow-md hover:shadow-green-500/20"
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          Order via WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

export default function ProductGrid() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-light/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
            Find Your Perfect Fit
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            From light spotting to heavy flow nights, we have a premium, rash-free solution designed exactly for your needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-stretch">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
