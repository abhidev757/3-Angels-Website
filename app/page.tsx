import Hero from "@/components/Hero";
import EmpathyBlock from "@/components/EmpathyBlock";
import TechGrid from "@/components/TechGrid";
import ProductGrid from "@/components/ProductGrid";
import Reviews from "@/components/Reviews";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center">
      <Hero />
      <EmpathyBlock />
      <TechGrid />
      <ProductGrid />
      <Reviews />
      <ContactForm />
      
      {/* Simple Footer */}
      <footer className="w-full py-8 text-center bg-brand-dark text-white/80">
        <p>© {new Date().getFullYear()} 3 Angels. All rights reserved.</p>
      </footer>
    </main>
  );
}
