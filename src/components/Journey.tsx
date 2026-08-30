import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HandUnderline, HandStar, ScrewRivet } from './HandDrawnAccents';
import { gsap, ScrollTrigger } from '../lib/gsap';

export const Journey: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header wipe
      gsap.from('.journey-heading', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.journey-heading', start: 'top 85%' },
      });

      // Underline draw
      gsap.from('.journey-underline', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.journey-heading', start: 'top 82%' },
        delay: 0.3,
      });

      // Scrubbed vertical line drawing down as user scrolls through journey
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-timeline-container',
              start: 'top 75%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          }
        );
      }

      // Individual milestone items animate in as line reaches them
      gsap.utils.toArray<HTMLElement>('.journey-item').forEach((item) => {
        const dot = item.querySelector('.journey-dot');
        const card = item.querySelector('.journey-card');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 78%',
          },
        });

        tl.from(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(2.5)',
        }).from(
          card,
          {
            x: item.classList.contains('from-left') ? -60 : 60,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.3'
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="journey-heading flex flex-col items-center text-center mb-16 sm:mb-24">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform -rotate-3">
            Milestones &amp; Growth
          </span>
          <HandStar className="w-5 h-5 text-[#ea6c28]" />
        </div>
        <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#133e3e] leading-none">
          MY JOURNEY
        </h2>
        <div className="journey-underline">
          <HandUnderline className="w-48 sm:w-64 h-4 text-[#ea6c28] mt-2" />
        </div>
      </div>

      {/* Vertical Timeline Container */}
      <div className="journey-timeline-container relative">

        {/* Central Handcrafted Vertical Line — scrubbed with GSAP */}
        <div
          ref={lineRef}
          className="absolute top-4 bottom-4 left-5 md:left-1/2 w-1 bg-[#133e3e] -translate-x-1/2 rounded-full"
        />

        {/* Timeline Items */}
        <div className="space-y-12 sm:space-y-16">
          {portfolioData.journey.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={item.year}
                className={`journey-item relative flex items-start md:items-center ${
                  isEven ? 'md:flex-row from-left' : 'md:flex-row-reverse from-right'
                }`}
              >
                {/* Center Circular Node */}
                <div className="journey-dot absolute left-5 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#e8e5de] border-4 border-[#133e3e] flex items-center justify-center hand-shadow-sm z-10 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-[#ea6c28] animate-ping" style={{ animationDuration: '3s' }} />
                </div>

                {/* Content Card */}
                <div
                  className={`journey-card ml-14 w-full md:ml-0 md:w-5/12 ${
                    isEven ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'
                  }`}
                >
                  <div className="relative bg-[#e8e5de] border-[3px] border-[#133e3e] rounded-3xl p-5 sm:p-7 hand-shadow hover:shadow-[10px_10px_0px_#ea6c28] transition-all duration-300 transform hover:-translate-y-1">

                    {/* Top Row: Year & Badge */}
                    <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-[#133e3e]/10">
                      <span className="font-display font-black text-3xl sm:text-4xl text-[#ea6c28] tracking-tight">
                        {item.year}
                      </span>
                      {item.badge && (
                        <span className="font-hand font-bold text-sm sm:text-base text-[#133e3e] bg-[#dedad3] px-3 py-1 rounded-full border border-[#133e3e]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Milestone Title & Story */}
                    <div className="mt-4">
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#133e3e] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-sans text-sm sm:text-base text-[#133e3e]/80 font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Hardware Rivet */}
                    <div className="absolute top-3 right-3 hidden sm:block">
                      <ScrewRivet />
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
