"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-100 text-stark py-20 px-6 overflow-hidden border-t border-white/5">
      
      {/* Massive Watermark Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-serif font-bold text-white/[0.02] pointer-events-none select-none tracking-tighter">
        INOR
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        
        {/* Branding & Intro */}
        <div className="md:col-span-4">
          <h3 className="font-serif text-3xl font-bold tracking-widest mb-6">INOR</h3>
          <p className="text-silver text-sm max-w-sm leading-relaxed">
            Premium construction, reconstruction, and real estate management in the heart of Kyiv since 1990.
          </p>
        </div>

        {/* Contacts Grid */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4">{t.contacts.locationLabel}</h4>
            <p className="font-sans text-sm text-silver/80">{t.contacts.locationText}</p>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4">{t.contacts.phoneLabel}</h4>
            <a 
              href={`tel:${t.contacts.phoneText.replace(/[^0-9+]/g, '')}`} 
              className="inline-block font-sans text-sm text-silver/80 relative group hover:text-white transition-colors"
            >
              {t.contacts.phoneText}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4">{t.contacts.emailLabel}</h4>
            <a 
              href={`mailto:${t.contacts.emailText}`} 
              className="inline-block font-sans text-sm text-silver/80 relative group hover:text-white transition-colors"
            >
              {t.contacts.emailText}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-gold mb-4">{t.contacts.faxLabel}</h4>
            <p className="font-sans text-sm text-silver/80">{t.contacts.faxText}</p>
          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <p className="text-silver/50 text-xs font-sans tracking-wide">
          © {new Date().getFullYear()} INOR. All rights reserved.
        </p>
        
        {/* Scroll to Top */}
        <button 
          onClick={handleScrollTop}
          className="group flex flex-col items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:border-gold hover:text-gold transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

    </footer>
  );
}
