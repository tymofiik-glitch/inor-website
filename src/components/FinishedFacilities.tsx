"use client";

import { useRef, useLayoutEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FACILITIES_IMAGES = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577416412292-647c60c41031?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop",
];

export default function FinishedFacilities() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const slideKeys = [
    t.facilities.dynasty,
    t.facilities.pankovskyi,
    t.facilities.grandPrix,
    t.facilities.aquamarin,
    t.facilities.delegation
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!scrollContainerRef.current) return;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${scrollContainerRef.current?.scrollWidth}`,
        }
      });

      // Calculate translation based on total width minus viewport width
      tl.to(scrollContainerRef.current, {
        x: () => -(scrollContainerRef.current!.scrollWidth - window.innerWidth),
        ease: "none"
      });
      
      // Image Parallax Effect
      const images = gsap.utils.toArray(".facility-bg");
      images.forEach((img: any) => {
        gsap.to(img, {
          x: "20%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${scrollContainerRef.current?.scrollWidth}`,
            scrub: true,
          }
        });
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen bg-dark-100 overflow-hidden flex flex-col justify-center">
      
      {/* Absolute Header Info */}
      <div className="absolute top-0 left-0 w-full pt-32 px-6 md:px-16 z-20 pointer-events-none">
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-stark mb-4 tracking-wide">
          {t.finished.title}
        </h2>
        <p className="text-silver/80 max-w-xl font-sans text-sm md:text-base leading-relaxed">
          {t.finished.description}
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollContainerRef} 
        className="flex gap-16 md:gap-32 w-[350vw] md:w-[250vw] h-[60vh] mt-24 px-6 md:px-32 items-center"
      >
        {slideKeys.map((title, index) => (
          <div 
            key={index} 
            className="group relative w-[75vw] md:w-[45vw] h-full overflow-hidden shrink-0 bg-obsidian cursor-pointer rounded-sm"
          >
            {/* Parallax Image Wrapper */}
            <div className="absolute inset-0 w-[120%] -left-[10%] h-full">
              <img 
                src={FACILITIES_IMAGES[index]} 
                alt={title}
                className="facility-bg w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-60"
              />
            </div>
            
            {/* Hover Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out border border-white/0 group-hover:border-white/10">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-gold font-sans text-xs tracking-widest uppercase mb-2">0{index + 1} / Project</div>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-stark tracking-wider">{title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center p-2 text-stark group-hover:bg-gold group-hover:border-gold group-hover:text-obsidian transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
