"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { motion } from "framer-motion";

export default function Reputation() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[70vh] bg-obsidian flex items-center justify-center overflow-hidden py-32 px-6">
      
      {/* Abstract Background Texture/Video placeholder */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-gold rounded-full mix-blend-multiply filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-silver rounded-full mix-blend-multiply filter blur-[150px] animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="max-w-5xl mx-auto text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="font-sans text-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-12 flex items-center justify-center gap-6">
            <span className="w-8 md:w-16 h-[1px] bg-gold block opacity-50"></span>
            {t.reputation.title}
            <span className="w-8 md:w-16 h-[1px] bg-gold block opacity-50"></span>
          </h2>
          
          <p className="font-serif text-3xl md:text-5xl lg:text-7xl text-stark leading-tight md:leading-snug tracking-wider">
            {t.reputation.content.split(',').map((part, i, arr) => (
              <span key={i}>
                {part}{i !== arr.length - 1 && ','}
                {i === 0 && <br className="hidden md:block" />}
              </span>
            ))}
          </p>
        </motion.div>
      </div>
      
    </section>
  );
}
