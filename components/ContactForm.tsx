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
    <section className="py-24 px-6 md:px-16 lg:px-24 bg-white relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side - Text */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight mb-6">
            Need Help Choosing? <br />
            <span className="text-brand">Let's Talk.</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-lg leading-relaxed">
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
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-pink-50 relative overflow-hidden">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 h-full"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">Routing to WhatsApp...</h3>
                <p className="text-neutral-600">Please hit send in your WhatsApp app to complete the request.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    placeholder="Your contact number"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-medium text-neutral-700 mb-2">Which product are you interested in?</label>
                  <select 
                    id="interest"
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select an option</option>
                    <option value="Starter Combo Pack">Starter Combo Pack</option>
                    <option value="XL Pads">XL Pads (350mm)</option>
                    <option value="Large Pads">Large Pads (290mm)</option>
                    <option value="Daily Wear">Daily Wear (180mm)</option>
                    <option value="Just looking for advice">Just looking for advice</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">Message (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={3}
                    placeholder="Any specific questions?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-4 mt-2 bg-brand hover:bg-brand-dark text-white font-bold rounded-xl shadow-md transition-colors flex justify-center items-center gap-2"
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