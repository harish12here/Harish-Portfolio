'use client';
import React, { useRef, useState } from 'react';
import { EXPERIENCES } from "@/lib/data";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CornerDownRight } from 'lucide-react';
import { BorderBeam } from "@/components/ui/border-beam";

// Array of non-AI vibrant colors for the skill tags
const TAG_COLORS = [
  "bg-emerald-500/10 text-emerald-600 dark:text-[#00ff66] border-emerald-500/30",
  "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
  "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30",
  "bg-lime-500/10 text-lime-600 dark:text-lime-400 border-lime-500/30",
  "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/30",
  "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 border-zinc-500/30",
];

const ExperienceCard = ({ exp, index, total, customClass = "" }) => {
  const detailsList = exp.details.filter(d => typeof d !== 'string' || !d.startsWith('Skills:'));
  const skillsLines = exp.details.filter(d => typeof d === 'string' && d.startsWith('Skills:'));

  const cardRef = useRef(null);

  return (
    <div 
      ref={cardRef}
      className={`exp-card ${customClass} w-[90vw] md:w-[70vw] max-w-5xl h-auto rounded-[2rem] p-6 md:p-12 shadow-2xl md:shadow-[0_10px_40px_rgba(0,0,0,0.1)] dark:md:shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col justify-between pointer-events-auto group bg-white dark:bg-[#0a0a0a] border border-transparent`}
    >
      {/* CONTINUOUS MOVING BORDER BEAM */}
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-100 z-10 overflow-hidden">
        <BorderBeam size={300} duration={5} delay={0} borderWidth={3} colorFrom="#00ff66" colorTo="#00ffff" />
      </div>
      
      {/* Date Pill (Desktop Absolute) */}
      <div className="hidden md:block absolute top-8 right-8 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 font-semibold text-sm whitespace-nowrap shadow-sm border border-zinc-200 dark:border-zinc-700/50 z-10 backdrop-blur-md">
        {exp.date}
      </div>

      {/* Top Header */}
      <div className="flex flex-col gap-3 mb-6 md:mb-8 border-b border-zinc-100 dark:border-zinc-800/50 pb-6 md:pb-8 md:pr-48 relative z-10">
        
        {/* Date Pill (Mobile In-Flow) */}
        <div className="md:hidden self-start mb-1 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 font-semibold text-xs whitespace-nowrap shadow-sm border border-zinc-200 dark:border-zinc-700/50">
          {exp.date}
        </div>

        <h3 className="text-2xl md:text-3xl lg:text-[2.5rem] font-black text-zinc-900 dark:text-white tracking-tight leading-[1.1] md:leading-[1.1]">
          {exp.role}
        </h3>
        <p className="text-xl md:text-3xl font-bold text-green-600 dark:text-[#00ff66]">
          {exp.company}
        </p>
      </div>

      {/* Body Details */}
      <div className="mb-8 space-y-4 text-zinc-600 dark:text-zinc-400 text-base md:text-lg lg:text-xl font-medium relative z-10">
        <ul className="space-y-4">
          {detailsList.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-4 group/item">
              <CornerDownRight className="text-green-600 dark:text-[#00ff66] w-5 h-5 shrink-0 mt-1 transition-transform duration-300 group-hover/item:translate-x-1 group-hover/item:text-[#00c8ff]" />
              <span className="leading-relaxed transition-colors duration-300 group-hover/item:text-zinc-800 dark:group-hover/item:text-zinc-200">{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Skills */}
      <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800/50 relative z-10">
        {skillsLines.map((skillLine, idx) => {
          const skills = skillLine.replace('Skills:', '').split(',').map(s => s.trim());
          return (
            <div key={idx} className="flex flex-wrap gap-2 md:gap-3">
              {skills.map((skill, sIdx) => {
                const colorClass = TAG_COLORS[sIdx % TAG_COLORS.length];
                return (
                  <span 
                    key={sIdx} 
                    className={`px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-bold tracking-wide rounded-xl border shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md cursor-default ${colorClass}`}
                  >
                    {skill}
                  </span>
                )
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Experience() {
  const containerRef = useRef(null);
  
  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Grab only the desktop versions of the cards
      const cards = gsap.utils.toArray('.desktop-exp-card');
      
      // --- DESKTOP ANIMATION (Folder Extraction) ---
      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          scale: 0.25, 
          rotation: (i % 2 === 0 ? 6 : -6) + (i * 2),
          y: -90 - (i * 15), 
          opacity: 1,
          zIndex: 30 + i,
          x: 0
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${cards.length * 1500}`, 
          scrub: 1,
          pin: true,
        }
      });

      cards.forEach((card, index) => {
        // Step 1: Extract UP
        tl.to(card, {
          y: -400,
          rotation: 0,
          duration: 0.8,
          ease: "power2.out",
          zIndex: 100 + index
        });

        // Step 2: Fly Right
        tl.to(card, {
          x: "45vw",
          y: "-10vh", 
          scale: 1,
          duration: 1.2,
          ease: "power3.inOut",
        });

        // Step 3: Pause
        tl.to({}, { duration: 1.5 }); 

        // Step 4: Overlap fade out
        if (index < cards.length - 1) {
          tl.to(card, {
            scale: 0.9, 
            y: "-15vh",
            opacity: 0, 
            duration: 0.8,
            ease: "power2.inOut"
          });
        }
      });

      return () => {
        gsap.set(cards, { clearProps: "all" });
      };
    });

  }, { scope: containerRef });

  return (
    <section 
      id="experience" 
      ref={containerRef}
      className="w-full relative bg-zinc-50 dark:bg-[#020202] md:h-screen md:overflow-hidden transition-colors duration-500"
    >
      {/* Title */}
      <div className="absolute top-12 md:top-32 left-1/2 -translate-x-1/2 md:left-24 md:translate-x-0 z-[150]">
         <h2 className="text-2xl md:text-4xl font-black text-zinc-800 dark:text-zinc-200 tracking-widest uppercase">
           EXPERIENCE
         </h2>
         <p className="text-zinc-500 text-sm md:text-base font-medium mt-1 md:text-left text-center">
           <span className="hidden md:inline">Scroll to extract files</span>
           <span className="md:hidden">Scroll to view</span>
         </p>
      </div>

      <div className="w-full h-full relative">
        {/* === RESPONSIVE MASTER FOLDER & DECK === */}
        <div className="w-full md:absolute md:left-[15vw] md:top-[60%] md:-translate-x-1/2 md:-translate-y-1/2 md:w-[320px] md:aspect-[5/4] md:perspective-[1000px] z-20 md:pointer-events-none px-4 pt-28 pb-32 md:p-0 flex flex-col md:block">
          
          {/* INVISIBLE FOLDER HIT AREA (Desktop only) */}
          <div className="hidden md:block absolute inset-0 z-[4] peer pointer-events-auto cursor-pointer"></div>

          {/* FOLDER LAYER 1: BACK FLAP (Desktop only) */}
          <div className="hidden md:block absolute inset-0 bg-zinc-200 dark:bg-[#161616] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.8)] border border-zinc-300 dark:border-zinc-800 z-[1] transition-transform duration-300 peer-hover:-translate-y-1">
             <div className="absolute -top-6 md:-top-8 left-0 w-[40%] h-10 md:h-12 bg-zinc-200 dark:bg-[#161616] rounded-t-2xl border-t border-l border-zinc-300 dark:border-zinc-800"></div>
          </div>

          {/* FOLDER LAYER 2: CARDS (Responsive) */}
          <div className="md:absolute md:inset-0 md:z-[2] md:pointer-events-none flex flex-col w-full">
            {EXPERIENCES.map((exp, index) => (
              <div 
                key={exp.id} 
                className="desktop-exp-card sticky md:absolute md:left-1/2 md:top-1/2 w-full md:w-auto"
                style={{ 
                  top: `calc(140px + ${index * 15}px)`, // Sticky top for mobile, overridden by GSAP inline styles on desktop
                  marginBottom: '60px' // Mobile margin
                }}
              >
                <ExperienceCard exp={exp} index={index} total={EXPERIENCES.length} customClass="relative w-full" />
              </div>
            ))}
          </div>

          {/* FOLDER LAYER 3: FRONT FLAP (Desktop only) */}
          <div 
            className="hidden md:flex absolute left-0 bottom-0 w-full h-2/3 bg-white/60 dark:bg-[#2a2a2a]/60 backdrop-blur-xl rounded-xl p-2 md:p-4 origin-bottom transition-transform duration-300 peer-hover:[transform:rotateX(-15deg)_skewX(5deg)] z-[3] flex items-end justify-center shadow-[0_-5px_20px_rgba(0,0,0,0.1)] dark:shadow-[0_-5px_20px_rgba(0,0,0,0.5)] border border-white/50 dark:border-zinc-700/50"
          >
            <span className="text-zinc-500 dark:text-zinc-300 text-sm md:text-lg font-black tracking-widest drop-shadow-md select-none">
              EXPERIENCE
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
