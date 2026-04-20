"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { ChevronRight, Play, Pause } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const IMAGES = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577416412292-647c60c41031?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?q=80&w=2067&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
];

export default function HeroSlider() {
  const { t } = useLanguage();
  const slides = t.hero.slides;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto play
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-obsidian">
      {/* Background Slides */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Ken Burns effect via CSS animation or Framer Motion */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 10, ease: "linear" }}
            className="w-full h-full"
          >
            <img 
              src={IMAGES[currentIndex]} 
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent opacity-90" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 flex flex-col justify-end pb-24 md:pb-32 z-10 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          
          <div className="lg:col-span-8 flex flex-col items-start pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              >
                <h1 className="font-serif text-5xl md:text-7xl font-bold text-stark leading-tight tracking-wide mb-6">
                  {slides[currentIndex].title}
                </h1>
                <p className="text-silver text-base md:text-lg max-w-2xl font-sans tracking-wide leading-relaxed mb-8">
                  {slides[currentIndex].description}
                </p>
                <button className="flex items-center gap-3 text-gold uppercase tracking-widest text-sm font-semibold hover:gap-5 transition-all group">
                  <span className="border-b border-gold pb-1">{t.hero.readMore}</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end items-center gap-8 pointer-events-auto">
            {/* Odometer / Counter */}
            <div className="flex text-stark items-baseline gap-1 font-serif text-3xl">
              <div className="relative h-10 w-8 overflow-hidden inline-flex justify-center">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={currentIndex}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.4, ease: "backOut" }}
                    className="absolute"
                  >
                    0{currentIndex + 1}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="text-silver/50 text-xl font-sans">/ 0{slides.length}</span>
            </div>

            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-stark hover:border-gold hover:text-gold transition-colors backdrop-blur-sm"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
