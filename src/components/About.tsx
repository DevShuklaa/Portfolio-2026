import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HandUnderline, HandStar, HandArrow } from './HandDrawnAccents';
import { Brain, Palette, Layers, Sparkles, Gamepad2, Heart, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/gsap';

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Gamepad2: <Gamepad2 className="w-5 h-5" />,
};

export const About: React.FC = () => {
  const [bubbleHover, setBubbleHover] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading wipe-in from left with reverse on scroll-back
      gsap.fromTo(
        '.about-heading-wrap',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.8,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.about-heading-wrap',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Underline draw
      gsap.fromTo(
        '.about-underline',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-heading-wrap',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.3,
        }
      );

      // Speech bubble — scale + rotate in (reverses when scrolling back up!)
      gsap.fromTo(
        '.about-bubble',
        { opacity: 0, scale: 0.85, rotation: -2, y: 30 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          y: 0,
          duration: 0.85,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: '.about-bubble',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Interest chips stagger in from left
      gsap.fromTo(
        '.about-interest',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-bubble',
            start: 'top 80%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.3,
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform -rotate-3">
            Get to know me
          </span>
          <HandStar className="w-5 h-5 text-[#ea6c28]" />
        </div>

        <div className="about-heading-wrap overflow-hidden">
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#133e3e] leading-none">
            ABOUT ME
          </h2>
        </div>

        <div className="about-underline">
          <HandUnderline className="w-48 sm:w-72 h-4 text-[#ea6c28] mt-2" />
        </div>
      </div>

      {/* Speech Bubble */}
      <div className="relative max-w-4xl mx-auto">

        {/* Decorative note */}
        <div className="absolute -top-10 right-8 hidden md:block">
          <div className="flex items-center gap-2">
            <span className="font-hand font-bold text-lg text-[#133e3e] transform -rotate-6">Dev's Story</span>
            <HandArrow className="w-12 h-6 text-[#ea6c28] transform rotate-45" />
          </div>
        </div>

        {/* Speech Bubble Card with glowing interactive aura on hover */}
        <div
          onMouseEnter={() => setBubbleHover(true)}
          onMouseLeave={() => setBubbleHover(false)}
          className={`about-bubble relative bg-[#e8e5de] border-4 border-[#133e3e] rounded-[32px] sm:rounded-[48px] rounded-bl-lg p-6 sm:p-10 md:p-14 transition-all duration-300 ${
            bubbleHover
              ? 'shadow-[0_0_35px_rgba(234,108,40,0.35),12px_12px_0px_#ea6c28] -translate-y-1'
              : 'shadow-[10px_10px_0px_#133e3e,16px_16px_0px_rgba(19,62,62,0.12)]'
          }`}
          style={{ willChange: 'transform' }}
        >
          {/* Speech tail */}
          <div className="absolute -bottom-8 left-8 sm:left-14 w-0 h-0 border-t-[32px] border-t-[#133e3e] border-r-[28px] border-r-transparent border-l-0" />
          <div className="absolute -bottom-[23px] left-[35px] sm:left-[59px] w-0 h-0 border-t-[24px] border-t-[#e8e5de] border-r-[22px] border-r-transparent border-l-0 z-10" />

          {/* Intro text */}
          <div className="space-y-4 text-base sm:text-xl md:text-2xl text-[#133e3e] font-sans font-medium leading-relaxed">
            <p className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#133e3e] tracking-tight">
              {portfolioData.about.intro}
            </p>
            <p className="text-[#133e3e]/90 font-medium">
              {portfolioData.about.statement}
            </p>
          </div>

          {/* Interests grid — Interactive Button Chips with Color Pattern Glow */}
          <div className="mt-8 pt-8 border-t-2 border-[#133e3e]/15">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ea6c28] animate-ping" style={{ animationDuration: '2.5s' }} />
              <p className="font-display font-bold text-sm sm:text-base uppercase tracking-widest text-[#ea6c28]">
                Things I Love &amp; Specialize In:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {portfolioData.about.interests.map((interest, idx) => (
                <div
                  key={idx}
                  data-cursor="click"
                  className="about-interest group relative flex items-center justify-between gap-3.5 bg-[#dedad3] hover:bg-gradient-to-r hover:from-[#fdf8f4] hover:to-[#ffedd5] border-2 border-[#133e3e] hover:border-[#ea6c28] p-3 sm:p-3.5 rounded-2xl hand-shadow-sm hover:shadow-[0_0_20px_rgba(234,108,40,0.4),6px_6px_0px_#133e3e] hover:-translate-y-1 hover:translate-x-0.5 transition-all duration-200 cursor-pointer overflow-hidden"
                >
                  {/* Subtle color shimmer background overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ea6c28]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="flex items-center gap-3.5 overflow-hidden z-10">
                    {/* Icon container with color flip & rotation */}
                    <div className="w-10 h-10 rounded-xl bg-[#e8e5de] group-hover:bg-[#ea6c28] border-2 border-[#133e3e] group-hover:border-[#133e3e] flex items-center justify-center shrink-0 shadow-sm text-[#ea6c28] group-hover:text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-200">
                      {iconMap[interest.icon] || <Sparkles className="w-5 h-5" />}
                    </div>

                    <span className="font-sans font-bold text-sm sm:text-base text-[#133e3e] group-hover:text-[#133e3e] transition-colors leading-snug">
                      {interest.text}
                    </span>
                  </div>

                  {/* Corner interactive indicator arrow */}
                  <ArrowUpRight
                    size={16}
                    className="text-[#ea6c28] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0 z-10 mr-1"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Signature */}
          <div className="mt-8 flex items-center justify-between flex-wrap gap-2 text-xs sm:text-sm font-bold text-[#133e3e]/70">
            <span className="flex items-center gap-1.5">
              <Heart size={16} className="text-[#ea6c28] fill-[#ea6c28] animate-pulse" />
              <span>{portfolioData.about.note}</span>
            </span>
            <span className="font-hand text-base sm:text-lg text-[#ea6c28]">~ Devesh</span>
          </div>
        </div>
      </div>
    </section>
  );
};
