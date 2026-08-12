"use client";
import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_PROJECTS, ARCHIVE_PROJECTS } from '@/lib/data';

// Prepare 4 slides: 3 featured projects + 1 archive slide
const slides = [
  ...FEATURED_PROJECTS.map((item, index) => ({
    ...item,
    type: 'featured',
    themeColor: ["#d11a4d", "#14b8a6", "#a855f7"][index % 3]
  })),
  {
    id: 'archive',
    title: 'View All Projects',
    type: 'archive',
    themeColor: '#eab308' // Yellow theme for archive slide
  }
];

// Removed PLACEHOLDER_IMAGES as requested
const Hexagon = ({ bgImage, index, activeColor }) => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0.8, opacity: 0 }}
    transition={{ duration: 0.5, delay: index * 0.05, ease: "backOut" }}
    className="relative w-full aspect-[1/1.1547] bg-zinc-200 dark:bg-[#111] cursor-pointer group"
    style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
  >
    <div className="absolute inset-0 bg-black/10 dark:bg-white/10 group-hover:opacity-0 transition-opacity duration-300" />
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: activeColor }} />
    
    <div 
      className="absolute inset-[2px] bg-white dark:bg-black overflow-hidden flex items-center justify-center"
      style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
    >
      <AnimatePresence>
        <motion.div 
          key={bgImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 bg-contain bg-no-repeat bg-center transition-transform duration-700 group-hover:scale-110 opacity-100" 
          style={{ backgroundImage: `url("${bgImage}")` }} 
        />
      </AnimatePresence>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `radial-gradient(circle at center, ${activeColor}80, transparent 80%)` }} />
    </div>
  </motion.div>
);

const HoneycombGrid = ({ activeColor, projectImages }) => {
  const [images, setImages] = useState(projectImages || []);

  useEffect(() => {
    if (projectImages && projectImages.length > 0) {
      setImages(projectImages);
    }
  }, [projectImages]);

  useEffect(() => {
    let interval;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        interval = setInterval(() => {
          setImages(prev => [...prev].sort(() => Math.random() - 0.5));
        }, 5000);
      } else {
        clearInterval(interval);
      }
    }, { threshold: 0 });

    const projectsSection = document.getElementById('projects');
    if (projectsSection) observer.observe(projectsSection);

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  const getRows = (count) => {
    if (count === 4) return [[0], [1, 2], [3]];
    if (count === 5) return [[0, 1], [2, 3, 4]];
    if (count === 6) return [[0, 1, 2], [3, 4], [5]];
    if (count >= 7) return [[0, 1], [2, 3, 4], [5, 6]];
    if (count === 3) return [[0], [1, 2]];
    if (count === 2) return [[0, 1]];
    return [[0]];
  };

  const rows = getRows(images.length);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-[650px] px-2 md:px-0">
      {rows.map((row, rowIndex) => (
        <div 
          key={rowIndex} 
          className={`flex justify-center gap-2 md:gap-3 w-full relative z-${rowIndex % 2 === 0 ? '10' : '20'} ${rowIndex > 0 ? '-mt-[9%] md:-mt-[10%]' : ''}`}
        >
          {row.map(imageIndex => (
            <div key={imageIndex} className="w-[31%]">
              <Hexagon bgImage={images[imageIndex]} index={imageIndex} activeColor={activeColor} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default function Projects() {
  const wrapperRef = useRef(null);
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [isMobileFlipped, setIsMobileFlipped] = useState(false);

  // GSAP Scroll Tracking
  useGSAP(() => {
    // 1000vh total scroll pinned distance ensures we have plenty of room for both featured and archive scrubbing
    const scrollDistance = window.innerHeight * 10;

    const st = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: `+=${scrollDistance}`,
      pin: sectionRef.current,
      pinSpacing: true,
      scrub: 1, // Smooth scrub
      onUpdate: (self) => {
        // We dedicate progress 0.0 to 0.55 to the 3 featured slides
        // We create a buffer zone from 0.55 to 0.6 where the archive list sits at the top before switching
        // We dedicate progress 0.6 to 1.0 to scrubbing the Archive list
        const ARCHIVE_SWITCH = 0.55;
        const ARCHIVE_SCROLL_START = 0.6;
        const numFeatured = FEATURED_PROJECTS.length; // 3

        if (self.progress < ARCHIVE_SWITCH) {
          // Map 0 -> 0.55 to indices 0, 1, 2
          const rawIndex = self.progress / (ARCHIVE_SWITCH / numFeatured);
          const newIndex = Math.min(Math.round(rawIndex), numFeatured - 1);
          
          if (newIndex !== activeIndexRef.current) {
            activeIndexRef.current = newIndex;
            setActiveIndex(newIndex);
            setIsMobileFlipped(false);
          }
        } else {
          // We are in the Archive section (index 3)
          const newIndex = slides.length - 1;
          if (newIndex !== activeIndexRef.current) {
            activeIndexRef.current = newIndex;
            setActiveIndex(newIndex);
            setIsMobileFlipped(false);
          }

          // Calculate archive progress (0 to 1) starting from ARCHIVE_SCROLL_START
          // This gives us a 50vh buffer where the list is pinned at the top when scrolling up!
          const archiveProg = Math.max(0, (self.progress - ARCHIVE_SCROLL_START) / (1 - ARCHIVE_SCROLL_START));
          
          // Direct DOM manipulation for buttery smooth scrolling
          const inner = document.getElementById('archive-inner');
          const outer = document.getElementById('archive-outer');
          
          if (inner && outer) {
            // Calculate max translation distance exactly to the bottom of the content
            const maxScroll = Math.max(0, inner.scrollHeight - outer.clientHeight);
            
            gsap.set(inner, { 
              y: -(archiveProg * maxScroll),
              ease: "none"
            });
          }
        }
      }
    });

    return () => st.kill();
  }, { scope: wrapperRef });

  const activeProject = slides[activeIndex] || slides[0];

  const scrollToProject = (index) => {
    if (wrapperRef.current) {
      const wrapperTop = window.scrollY + wrapperRef.current.getBoundingClientRect().top;
      const scrollDistance = window.innerHeight * 10;
      
      const ARCHIVE_SWITCH = 0.55;
      const ARCHIVE_SCROLL_START = 0.6;
      const numFeatured = FEATURED_PROJECTS.length;
      let targetProgress = 0;

      if (index < numFeatured) {
        // Start of the featured slide's scroll zone
        targetProgress = index * (ARCHIVE_SWITCH / numFeatured);
      } else {
        // Archive tab clicks jump exactly to the point where scrolling down immediately moves the list,
        // and scrolling up gives you the nice buffer!
        targetProgress = ARCHIVE_SCROLL_START + 0.01;
      }
      
      const targetY = wrapperTop + (targetProgress * scrollDistance);
      
      window.scrollTo({
        top: targetY,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div ref={wrapperRef} className="w-full relative">
      <section ref={sectionRef} id="projects" className="h-screen w-full bg-white dark:bg-[#050505] overflow-hidden flex flex-col relative transition-colors duration-500">
        
        {/* Chrome-like Tab Navigation Bar */}
        <div className="absolute top-[72px] md:top-[85px] left-0 w-full h-12 bg-zinc-100 dark:bg-[#1c1c1c] border-y border-black/10 dark:border-black/40 z-[100] flex items-end px-2 pt-2 gap-1 overflow-x-auto no-scrollbar transition-colors duration-500">
          {slides.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                onClick={() => scrollToProject(idx)}
                className={`relative flex items-center justify-center min-w-[140px] max-w-[220px] flex-1 h-[34px] px-3 text-[11px] font-medium rounded-t-lg transition-colors group ${
                  isActive 
                    ? 'bg-white dark:bg-[#050505] text-black dark:text-white z-10 before:absolute before:-bottom-0 before:-left-3 before:w-3 before:h-3 before:rounded-br-lg before:shadow-[5px_5px_0_5px_white] dark:before:shadow-[5px_5px_0_5px_#050505] after:absolute after:-bottom-0 after:-right-3 after:w-3 after:h-3 after:rounded-bl-lg after:shadow-[-5px_5px_0_5px_white] dark:after:shadow-[-5px_5px_0_5px_#050505]'
                    : 'bg-zinc-200 dark:bg-[#333333] text-black/60 dark:text-white/60 hover:bg-zinc-300 dark:hover:bg-[#404040] z-0 hover:text-black dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: project.themeColor }} />
                  <span className="truncate">{project.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Abstract Background Strips — Shutter open/close animation */}
        {activeProject.type === 'featured' && (
          <div className="hidden md:block absolute inset-0 pointer-events-none z-0 overflow-hidden mt-[130px]">
            <AnimatePresence>
              <motion.div key={activeProject.id} className="absolute inset-0">
                <motion.div className="absolute top-[21.42vh] left-[68%] w-[32%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.02 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[28.56vh] left-[62.5%] w-[37.5%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.04 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[35.7vh] left-[12.5%] w-[87.5%] h-[14.28vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.06 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[49.98vh] left-[12.5%] w-[4.5%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.08 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[49.98vh] left-[36.5%] w-[63.5%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.10 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[57.12vh] left-[17%] w-[61%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.12 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[64.26vh] left-[0%] w-[17%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.14 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[64.26vh] left-[26.5%] w-[51.5%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.16 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[71.4vh] left-[0%] w-[36.5%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.18 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[71.4vh] left-[48%] w-[52%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.20 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[78.54vh] left-[17%] w-[83%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.22 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[85.68vh] left-[0%] w-[17%] h-[7.14vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.24 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[85.68vh] left-[57.5%] w-[42.5%] h-[7.14vh] origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.26 }} style={{ backgroundColor: activeProject.themeColor }} />
                <motion.div className="absolute top-[92.82vh] left-[36.5%] w-[63.5%] h-[7.18vh] origin-right" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }} transition={{ duration: 0.3, delay: 0.28 }} style={{ backgroundColor: activeProject.themeColor }} />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Central Content Area */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeProject.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="absolute inset-0 w-full h-full"
          >
            {activeProject.type === 'featured' ? (
              <div className="absolute left-1/2 -translate-x-1/2 w-[90%] h-full max-w-[1600px] flex flex-col md:flex-row items-center justify-between pt-40 md:pt-36 pb-10 md:pb-0 gap-10 md:gap-4">
                
                {/* Left Side: 3D Flip Card */}
                <div className="relative w-full md:w-[45%] 2xl:w-[40%] h-[400px] md:h-[60vh] z-30 flex items-center justify-start [perspective:1000px] group cursor-pointer">
                  <div className={`w-full h-full relative [transform-style:preserve-3d] transition-transform duration-700 ${isMobileFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
                    
                    {/* FRONT */}
                    <div className={`absolute inset-0 [backface-visibility:hidden] flex flex-col items-start justify-center pr-4 transition-all duration-300 ${isMobileFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}>
                      
                      {/* Buttons (Moved above the title) */}
                      <div className="flex items-center gap-3 mb-6 z-50 relative pointer-events-auto">
                        {activeProject.link && (
                          <a 
                            href={activeProject.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="relative group/3dbtn inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-2.5 font-black text-white uppercase tracking-wider md:tracking-[0.2em] text-[10px] md:text-xs sm:text-sm rounded-lg md:rounded-xl transition-all duration-150 active:translate-y-[6px] hover:-translate-y-[2px] cursor-pointer whitespace-nowrap"
                            style={{ 
                              backgroundColor: activeProject.themeColor,
                              boxShadow: `0 6px 0 ${activeProject.themeColor}aa, 0 15px 20px rgba(0,0,0,0.4)`
                            }}
                          >
                            <span className="relative flex items-center gap-1.5 md:gap-2 drop-shadow-md">
                              <span>View Live</span>
                              <svg className="w-3 h-3 md:w-4 md:h-4 transform transition-transform duration-300 group-hover/3dbtn:translate-x-1" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </span>
                          </a>
                        )}
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); setIsMobileFlipped(true); }}
                          className="hidden md:inline-flex relative group/descbtn items-center justify-center px-4 py-2 md:px-6 md:py-2.5 font-black text-black dark:text-white uppercase tracking-wider md:tracking-[0.2em] text-[10px] md:text-xs sm:text-sm rounded-lg md:rounded-xl transition-all duration-150 active:translate-y-[6px] hover:-translate-y-[2px] cursor-pointer border-2 border-black/10 dark:border-white/10 whitespace-nowrap"
                          style={{ 
                            backgroundColor: 'transparent',
                            boxShadow: `0 6px 0 rgba(128,128,128,0.2), 0 15px 20px rgba(0,0,0,0.2)`
                          }}
                        >
                          <span className="relative flex items-center gap-1.5 md:gap-2 drop-shadow-sm">
                            <span>View Desc</span>
                            <svg className="w-3 h-3 md:w-4 md:h-4 transform transition-transform duration-300 group-hover/descbtn:rotate-180" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                          </span>
                        </button>
                      </div>

                      <h3 className="text-[2.5rem] sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase font-montserrat tracking-tighter text-black dark:text-white leading-[0.9] mb-4 md:mb-8 transition-colors duration-500">
                        {activeProject.title}
                      </h3>
                      
                      <div className="hidden md:flex flex-wrap gap-2 md:gap-3 z-50">
                        {activeProject.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1.5 text-xs md:text-sm font-bold uppercase tracking-wider border border-black/20 dark:border-white/20 text-black dark:text-white rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm transition-colors duration-500">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* BACK */}
                    <div 
                      className={`hidden md:flex absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] flex-col justify-center bg-white dark:bg-[#0a0a0a] p-5 md:p-12 rounded-3xl border border-black/10 dark:border-white/10 shadow-2xl transition-all duration-500 overflow-hidden group/back ${!isMobileFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}
                    >
                      {/* Dynamic Background Aura */}
                      <div 
                        className="absolute -top-[20%] -right-[20%] w-[60%] h-[60%] rounded-full opacity-15 dark:opacity-20 blur-[80px] pointer-events-none transition-colors duration-700"
                        style={{ backgroundColor: activeProject.themeColor }}
                      />
                      <div 
                        className="absolute -bottom-[20%] -left-[20%] w-[60%] h-[60%] rounded-full opacity-10 blur-[80px] pointer-events-none transition-colors duration-700"
                        style={{ backgroundColor: activeProject.themeColor }}
                      />

                      <h4 className="text-lg md:text-3xl font-black mb-4 md:mb-8 uppercase tracking-wider relative z-10 flex items-center gap-4 drop-shadow-sm" style={{ color: activeProject.themeColor }}>
                        <span className="w-8 h-1.5 rounded-full" style={{ backgroundColor: activeProject.themeColor }}></span>
                        About The Project
                      </h4>
                      
                      <p className="text-black/80 dark:text-white/80 text-xs sm:text-sm md:text-[17px] leading-[1.8] font-medium md:font-normal mb-4 md:mb-8 transition-colors duration-500 overflow-y-auto pr-4 relative z-10 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-black/10 dark:scrollbar-thumb-white/10">
                        {activeProject.description}
                      </p>

                      <button 
                        onClick={(e) => { e.stopPropagation(); setIsMobileFlipped(false); }}
                        className="group/goback relative mt-2 md:mt-4 self-start px-4 py-2 md:px-8 md:py-3.5 rounded-full font-black text-[10px] md:text-xs uppercase tracking-[0.2em] bg-transparent text-black dark:text-white transition-all active:scale-95 z-10 overflow-hidden"
                      >
                        {/* Button Background & Border */}
                        <div className="absolute inset-0 rounded-full border-2 border-black/20 dark:border-white/20 group-hover/goback:border-transparent transition-colors duration-300"></div>
                        <div 
                          className="absolute inset-0 rounded-full opacity-0 group-hover/goback:opacity-100 transition-opacity duration-300"
                          style={{ backgroundColor: activeProject.themeColor }}
                        ></div>
                        
                        <span className="relative z-10 flex items-center gap-2 group-hover/goback:text-white transition-colors duration-300">
                          <svg className="w-3 h-3 md:w-4 md:h-4 transform transition-transform duration-300 group-hover/goback:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                          Go Back
                        </span>
                      </button>
                    </div>

                  </div>
                </div>

                {/* Right Side: Honeycomb Grid */}
                <div className="relative w-full md:w-[55%] 2xl:w-[50%] h-[40vh] md:h-[50vh] 2xl:h-[60vh] flex items-center justify-center z-10 md:z-20 mt-8 md:mt-0">
                  <HoneycombGrid activeColor={activeProject.themeColor} projectImages={activeProject.images} />
                </div>

              </div>
            ) : (
              // Archive List View for Slide 4 (Scrubbed by GSAP)
              <div id="archive-outer" className="absolute top-[125px] md:top-[140px] left-0 w-full h-[calc(100vh-125px)] md:h-[calc(100vh-140px)] pb-0 overflow-hidden z-30 flex flex-col justify-start pointer-events-auto">
                <div id="archive-inner" className="w-full px-6 md:px-12 flex flex-col gap-0 relative">
                  {ARCHIVE_PROJECTS.map((project, idx) => (
                    <div 
                      key={project.id} 
                      className="group relative w-full border-b border-black/10 dark:border-white/10 py-12 md:py-20 transition-all duration-500 hover:bg-white dark:hover:bg-[#050505] flex flex-col md:flex-row items-center justify-between"
                    >
                      {/* Left Side (60%) - Title & Tech Stack */}
                      <div className="w-full md:w-[60%] flex flex-col items-start justify-center z-20 relative transition-opacity duration-500">
                        <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-[110px] font-black uppercase font-montserrat tracking-tighter text-black dark:text-white leading-[0.85] text-left">
                          {project.title}
                        </h2>
                        
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                           {project.tags.map((tag, i) => (
                              <span key={i} className="px-4 py-1.5 bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 text-black dark:text-white rounded-full text-xs font-bold uppercase tracking-wider">
                                {tag}
                              </span>
                           ))}
                           
                           {/* Live Button */}
                           <a 
                             href={project.link} 
                             target="_blank" 
                             rel="noreferrer"
                             className="group/arcbtn relative ml-2 px-6 py-2 bg-white dark:bg-black text-black dark:text-white border-2 border-black dark:border-white rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-150 active:translate-y-[4px] hover:-translate-y-[2px] flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,1)] dark:shadow-[0_4px_0_rgba(255,255,255,1)] active:shadow-none"
                           >
                             <span className="relative z-10 flex items-center gap-2">
                               <span>View Live</span>
                               <svg className="w-4 h-4 transform transition-transform duration-300 group-hover/arcbtn:translate-x-1" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                             </span>
                           </a>
                        </div>
                      </div>

                      {/* Right Side (40%) - Image Reveal */}
                      <div className="hidden md:flex md:w-[40%] justify-end items-center z-10 relative pointer-events-none">
                         <img 
                           src={project.imageUrl} 
                           alt={project.title} 
                           className="w-[280px] md:w-[450px] lg:w-[90%] xl:w-[80%] h-auto object-cover rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] origin-center md:origin-right" 
                         />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}          </motion.div>
        </AnimatePresence>

      </section>

    </div>
  );
}
