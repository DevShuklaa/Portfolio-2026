import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HandUnderline, HandStar } from './HandDrawnAccents';
import { Sparkles, Terminal } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/gsap';

const categories = ['ALL', 'Language', 'Frontend', 'Backend & DB', 'Tools & Design'] as const;

export const Technologies: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredTechs = activeCategory === 'ALL'
    ? portfolioData.technologies
    : portfolioData.technologies.filter(t => t.category === activeCategory);

  // Initial ScrollTrigger entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header wipe from left
      gsap.fromTo(
        '.tech-heading',
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.tech-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Underline draw
      gsap.fromTo(
        '.tech-underline',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.tech-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.25,
        }
      );

      // Filter tabs stagger in from left
      gsap.fromTo(
        '.tech-tab-btn',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.45,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: '.tech-tab-btn',
            start: 'top 88%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Tech cards pop in with bouncy stagger
      gsap.fromTo(
        '.tech-sticker-card',
        { opacity: 0, scale: 0.75, y: 35 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.04,
          duration: 0.55,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Bottom banner slide in
      gsap.fromTo(
        '.tech-bottom-banner',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.tech-bottom-banner',
            start: 'top 90%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate cards when filter changes
  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.querySelectorAll('.tech-sticker-card'),
        { opacity: 0, scale: 0.8, y: 20 },
        { opacity: 1, scale: 1, y: 0, stagger: 0.04, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="tech-heading flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform -rotate-2">
              Toolkit &amp; Stack
            </span>
            <HandStar className="w-5 h-5 text-[#ea6c28]" />
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#133e3e] leading-none">
            TECHNOLOGIES
          </h2>
          <div className="tech-underline">
            <HandUnderline className="w-48 sm:w-80 h-4 text-[#ea6c28] mt-2" />
          </div>
        </div>

        {/* Editorial note */}
        <div className="mt-4 md:mt-0 max-w-md">
          <p className="font-sans text-sm sm:text-base text-[#133e3e]/80 font-medium">
            A curated stack of languages, libraries, and tools I use to turn challenging ideas into clean, efficient code.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-14">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`tech-tab-btn px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-display font-extrabold tracking-wider uppercase transition-all duration-200 border-2 border-[#133e3e] cursor-pointer ${
                isActive
                  ? 'bg-[#ea6c28] text-white hand-shadow transform -translate-y-1'
                  : 'bg-[#e8e5de] text-[#133e3e] hover:bg-[#dedad3] hover:-translate-y-0.5 hand-shadow-sm'
              }`}
            >
              {cat === 'ALL' ? 'ALL TECH' : cat}
            </button>
          );
        })}
      </div>

      {/* Interactive Sticker Board */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
      >
        {filteredTechs.map((tech) => {
          const isHighlight = tech.highlight;
          return (
            <div
              key={tech.name}
              style={{
                transform: `rotate(${tech.rotation || '0deg'})`,
              }}
              className={`tech-sticker-card group relative p-5 sm:p-6 rounded-3xl border-[3px] border-[#133e3e] transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:z-20 cursor-default ${
                isHighlight
                  ? 'bg-[#e8e5de] hand-shadow hover:shadow-[10px_10px_0px_#ea6c28]'
                  : 'bg-[#dedad3] hand-shadow-sm hover:shadow-[8px_8px_0px_#133e3e]'
              }`}
            >
              {/* Corner decorative pin/dot */}
              <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#133e3e]/30 group-hover:bg-[#ea6c28] group-hover:scale-125 transition-all" />

              {/* Category Tag */}
              <span className="font-hand font-bold text-xs sm:text-sm text-[#ea6c28] block mb-1">
                {tech.category}
              </span>

              {/* Tech Name */}
              <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-[#133e3e] tracking-tight group-hover:text-[#ea6c28] transition-colors">
                {tech.name}
              </h3>

              {/* Highlight badge */}
              {tech.highlight && (
                <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-[#133e3e]/60">
                  <Sparkles size={12} className="text-[#ea6c28]" />
                  <span>Primary Focus</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Editorial Banner */}
      <div className="tech-bottom-banner mt-12 sm:mt-16 bg-[#133e3e] text-[#dedad3] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 hand-shadow">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#ea6c28] border-2 border-white flex items-center justify-center text-white shrink-0">
            <Terminal size={24} />
          </div>
          <div>
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-white">
              Always Learning &amp; Exploring
            </h4>
            <p className="font-sans text-xs sm:text-sm text-[#dedad3]/80">
              Continuously sharpening problem-solving patterns, system design, and emerging web technologies.
            </p>
          </div>
        </div>

        <a
          href="#contact"
          className="px-5 py-2.5 bg-[#ea6c28] hover:bg-[#cf5513] text-white font-display font-bold text-sm rounded-xl border-2 border-[#133e3e] hand-shadow-sm whitespace-nowrap transition-transform hover:-translate-y-0.5"
        >
          Discuss Tech Stack →
        </a>
      </div>
    </section>
  );
};
