'use client';
import { useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useGSAP(() => {
    if (!isLoaded) return;

    // Scroll reveal animation for all other sections (except About, which handles its own complex entrance)
    const sections = ['skills', 'projects', 'experience', 'contact'];
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const heading = section.querySelector('h2');
      if (!heading) return;

      gsap.fromTo(heading,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
  }, [isLoaded]);

  return (
    <>
      {/* The Preloader handles its own fade out via GSAP, then calls onComplete */}
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      {/* Main Content is revealed after Preloader finishes */}
      <main className={`relative ${!isLoaded ? 'h-screen overflow-hidden' : ''}`}>
        <Navbar isLoaded={isLoaded} />
        <Hero isLoaded={isLoaded} />
        
        <About />
        
        <Skills />
        
        <Projects />
        
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  );
}
