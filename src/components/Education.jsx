"use client";
import React, { useRef } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import { HangingIdCard } from '@/components/ui/HangingIdCard';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { GraduationCap, School, Backpack } from 'lucide-react';

const EDUCATION_DATA = [
  {
    id: 1,
    name: 'K.S.R. College of Engineering',
    role: 'Computer Science and Engineering',
    badgeId: 'B.E. • 2026 • 7.67 CGPA',
    description: 'Coursework includes Web Development and Database Management Systems. Active member of technical clubs.',
    accentColor: '#00ff66',
    imageText: <GraduationCap size={32} color="#00ff66" />,
    ropeLength: 120
  },
  {
    id: 2,
    name: 'Nehru Higher Secondary School',
    role: '12th Grade ',
    badgeId: '2022 • 64%',
    description: 'Specialized in Physics, Chemistry, and Mathematics. Participated in regional science exhibitions and coding competitions.',
    accentColor: '#3758f9',
    imageText: <School size={32} color="#3758f9" />,
    ropeLength: 160
  },
  {
    id: 3,
    name: 'Nehru Higher Secondary School',
    role: '10th Grade',
    badgeId: '2020 • 79%',
    description: 'Core focus on foundational academics, early computer science exposure, and extracurricular leadership activities.',
    accentColor: '#ff0055',
    imageText: <Backpack size={32} color="#ff0055" />,
    ropeLength: 140
  }
];

export default function Education() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const cards = containerRef.current?.querySelectorAll(".education-card");
    if (!cards || cards.length === 0) return;
    
    gsap.from(cards, {
      opacity: 0, 
      y: -60, 
      duration: 1.2, 
      ease: "elastic.out(1, 0.5)",
      stagger: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="education" className="min-h-screen w-full flex flex-col pt-20 border-t border-black/10 dark:border-white/5 relative bg-white dark:bg-[#020202] transition-colors duration-500">
      

      
      <div className="w-full px-6 md:px-12 z-10 relative">
        <SectionHeader title="EDUCATION" />
      </div>

      {/* Reduced the horizontal gap to prevent overflow on standard screens (gap-6 lg:gap-12 xl:gap-20) */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 pt-0 pb-12 flex flex-col md:flex-row justify-center items-center md:items-start gap-12 lg:gap-12 xl:gap-20 -mt-12 md:-mt-16 relative z-10">
        {EDUCATION_DATA.map((edu) => (
          <div key={edu.id} className="education-card">
            <HangingIdCard
              name={edu.name}
              role={edu.role}
              badgeId={edu.badgeId}
              description={edu.description}
              accentColor={edu.accentColor}
              imageText={edu.imageText}
              ropeLength={edu.ropeLength}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
