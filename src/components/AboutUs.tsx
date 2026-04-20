"use client";

import { useRef, useLayoutEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutUs() {
  const { t, language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Split text into words for scrub effect
      if (!textRef.current) return;
      const words = textRef.current.innerText.split(" ");
      textRef.current.innerHTML = "";
      
      words.forEach((word) => {
        const span = document.createElement("span");
        span.innerText = word + " ";
        span.className = "inline-block opacity-20 transition-colors";
        textRef.current?.appendChild(span);
      });

      const spans = textRef.current.querySelectorAll("span");

      gsap.to(spans, {
        opacity: 1,
        color: "#D4AF37", // Gold
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center+=100",
          end: "bottom center",
          scrub: 1,
        }
      });
      
      // Image Parallax
      gsap.fromTo(".about-img", 
        { y: -50 },
        { 
          y: 50, 
          ease: "none", 
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

    }, containerRef);
    return () => ctx.revert();
  }, [language]); // re-run effect on language change

  return (
    <section ref={containerRef} className="relative min-h-[90vh] bg-obsidian py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Sticky Text Side */}
        <div className="flex flex-col justify-center h-full">
          <div className="md:sticky md:top-48">
            <h2 className="font-sans text-gold text-sm tracking-[0.3em] uppercase mb-8 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-gold block"></span>
              {t.about.title}
            </h2>
            <p 
              ref={textRef} 
              className="font-serif text-3xl md:text-5xl lg:text-6xl text-stark font-medium leading-tight mb-12 tracking-wide"
            >
              {t.about.content}
            </p>
            <button className="flex items-center gap-3 text-silver hover:text-gold uppercase tracking-widest text-sm font-semibold transition-all group">
              <span className="border-b border-white/20 group-hover:border-gold pb-1 transition-colors">
                {t.about.readMore}
              </span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Cinematic Imagery Side */}
        <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden rounded-sm filter grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1500&auto=format&fit=crop"
            alt="About INOR"
            className="about-img absolute top-0 left-0 w-full h-[120%] object-cover opacity-80"
          />
        </div>
        
      </div>
    </section>
  );
}
