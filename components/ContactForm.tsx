"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // State to hold the form data
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Format the data for WhatsApp (using %0A for line breaks)
    const whatsappText = `*New Call Back Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Interested In:* ${formData.interest || "Not specified"}%0A*Message:* ${formData.message || "None"}`;
    
    // 2. Open WhatsApp in a new tab with the pre-filled message
    // REPLACE 91XXXXXXXXXX with the actual phone number!
    window.open(`https://wa.me/91XXXXXXXXXX?text=${whatsappText}`, "_blank");

    // 3. Show the success UI
    setIsSubmitted(true);
    
    // 4. Reset form success message and clear data after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", phone: "", interest: "", message: "" });
    }, 5000);
  };

  return (
    <section className="py-12 md:py-24 px-5 md:px-16 lg:px-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-center">
        
        {/* Left Side - Text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-tight mb-4">
            Need Help Choosing? <br />
            <span className="text-brand">Let&apos;s Talk.</span>
          </h2>
          <p className="text-base md:text-lg text-neutral-600 max-w-lg leading-relaxed">
            Leave your details below or request a callback, and our team will guide you to the perfect fit for your body and cycle.
          </p>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-1/2"
        >
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-xl border border-pink-50 relative overflow-hidden">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-green-500" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-2">Routing to WhatsApp...</h3>
                <p className="text-sm md:text-base text-neutral-600">Please hit send in your WhatsApp app to complete the request.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 text-base rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    placeholder="Your contact number"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 text-base rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                  />
                </div>

                {/* Product Interest */}
                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Which product are you interested in?
                  </label>
                  <select 
                    id="interest"
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                    className="w-full px-4 py-3 text-base rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select an option</option>
                    <option value="Starter Combo Pack">Starter Combo Pack</option>
                    <option value="XL Pads">XL Pads (350mm)</option>
                    <option value="Large Pads">Large Pads (290mm)</option>
                    <option value="Daily Wear">Daily Wear (180mm)</option>
                    <option value="Just looking for advice">Just looking for advice</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Message <span className="text-neutral-400">(Optional)</span>
                  </label>
                  <textarea 
                    id="message" 
                    rows={3}
                    placeholder="Any specific questions?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 text-base rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  className="w-full py-4 mt-1 bg-brand hover:bg-brand-dark text-white font-bold text-base rounded-xl shadow-md active:scale-95 transition-all flex justify-center items-center gap-2"
                >
                  Request a Call Back
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}