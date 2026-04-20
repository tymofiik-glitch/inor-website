"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Globe, ChevronDown } from "lucide-react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 100 && previous && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-300",
        scrolled ? "bg-obsidian/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="font-serif text-3xl font-bold tracking-widest text-stark">
          INOR
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-gold transition-colors relative group">
            {t.nav.home}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/about" className="hover:text-gold transition-colors relative group">
            {t.nav.about}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span>
          </Link>
          
          <div className="relative group cursor-pointer flex items-center gap-1 hover:text-gold transition-colors">
            {t.nav.rental}
            <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
            
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all bg-obsidian/95 backdrop-blur-lg border border-white/10 rounded-xl p-2 flex flex-col shadow-2xl">
              {Object.values(t.rental).map((item, idx) => (
                <div key={idx} className="px-4 py-2 hover:bg-white/5 rounded-lg text-stark/80 hover:text-gold transition-colors text-xs whitespace-nowrap">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative group cursor-pointer flex items-center gap-1 hover:text-gold transition-colors">
            {t.nav.facilities}
            <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
            
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all bg-obsidian/95 backdrop-blur-lg border border-white/10 rounded-xl p-2 flex flex-col shadow-2xl">
              {Object.values(t.facilities).map((item, idx) => (
                <div key={idx} className="px-4 py-2 hover:bg-white/5 rounded-lg text-stark/80 hover:text-gold transition-colors text-xs whitespace-nowrap">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <Link href="/contacts" className="hover:text-gold transition-colors relative group">
            {t.nav.contacts}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"></span>
          </Link>
        </nav>

        {/* LANG SWITCHER */}
        <div className="flex items-center gap-2 text-sm font-medium">
          <Globe className="w-4 h-4 opacity-60" />
          <button 
            onClick={() => setLanguage('ua')} 
            className={cn("transition-colors", language === 'ua' ? "text-gold" : "text-stark/60 hover:text-stark")}
          >
            UA
          </button>
          <span className="text-white/20\">/</span>
          <button 
            onClick={() => setLanguage('en')} 
            className={cn("transition-colors", language === 'en' ? "text-gold" : "text-stark/60 hover:text-stark")}
          >
            EN
          </button>
        </div>
      </div>
    </motion.header>
  );
}
