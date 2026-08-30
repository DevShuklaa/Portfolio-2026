import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HandUnderline, HandStar } from './HandDrawnAccents';
import { Code, Terminal, Palette, Flame, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/gsap';

const iconList = [
  <Code className="w-6 h-6 text-[#ea6c28]" />,
  <Terminal className="w-6 h-6 text-[#133e3e]" />,
  <Palette className="w-6 h-6 text-[#ea6c28]" />,
  <Flame className="w-6 h-6 text-[#133e3e]" />,
];

export const WhatIDo: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading slide up with reverse on scroll-back
      gsap.fromTo(
        '.whatido-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.whatido-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      gsap.fromTo(
        '.whatido-underline',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.whatido-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.25,
        }
      );

      // Cards — alternate from left and right with reverse on scroll-back
      gsap.utils.toArray<HTMLElement>('.whatido-card').forEach((card, i) => {
        const fromLeft = i % 2 === 0;
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: fromLeft ? -60 : 60,
            y: 30,
            rotation: fromLeft ? -2.5 : 2.5,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="what-i-do"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 pb-6 border-b-2 border-[#133e3e]/20">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform -rotate-2">
              Capabilities &amp; Focus
            </span>
            <HandStar className="w-5 h-5 text-[#ea6c28]" />
          </div>
          <h2 className="whatido-heading font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#133e3e] leading-none">
            WHAT I DO
          </h2>
          <div className="whatido-underline">
            <HandUnderline className="w-48 sm:w-64 h-3.5 text-[#ea6c28] mt-2" />
          </div>
        </div>

        <p className="mt-4 md:mt-0 font-sans text-base sm:text-lg text-[#133e3e]/80 max-w-md font-medium">
          Combining logical precision with creative visual craft to engineer delightful software.
        </p>
      </div>

      {/* Editorial Poster Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {portfolioData.whatIDo.map((item, index) => {
          const isOrangeAccent = index % 2 === 0;
          return (
            <div
              key={item.number}
              className="whatido-card group relative bg-[#e8e5de] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-8 lg:p-10 hand-shadow hover:shadow-[12px_12px_0px_#ea6c28] transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
              style={{ willChange: 'transform' }}
            >
              {/* Number + Icon */}
              <div className="flex items-center justify-between pb-6 border-b-2 border-[#133e3e]/10">
                <span className="whatido-number font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter text-[#133e3e]/25 group-hover:text-[#ea6c28] transition-colors">
                  {item.number}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-[#dedad3] border-2 border-[#133e3e] flex items-center justify-center hand-shadow-sm group-hover:rotate-6 transition-transform">
                  {iconList[index]}
                </div>
              </div>

              {/* Title & Description */}
              <div className="my-6">
                <div className="flex items-center gap-3">
                  <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#133e3e] tracking-tight group-hover:text-[#ea6c28] transition-colors">
                    {item.title}
                  </h3>
                  <ArrowUpRight className="w-6 h-6 text-[#133e3e] opacity-40 group-hover:opacity-100 group-hover:text-[#ea6c28] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>

                <p className="mt-3 font-heading font-bold text-lg sm:text-xl text-[#133e3e]">
                  {item.summary}
                </p>
                <p className="mt-2 font-sans text-sm sm:text-base text-[#133e3e]/75 font-medium leading-relaxed">
                  {item.details}
                </p>
              </div>

              {/* Bottom edge bar */}
              <div className="pt-4 border-t border-[#133e3e]/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${isOrangeAccent ? 'bg-[#ea6c28]' : 'bg-[#133e3e]'}`} />
                  <span className="font-hand font-bold text-sm text-[#133e3e]/80">Precision &amp; Craft</span>
                </div>
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#133e3e]/50">
                  Phase 0{index + 1}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
