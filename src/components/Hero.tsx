import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HeroCharacter } from './HeroCharacter';
import { HandUnderline, HandStar } from './HandDrawnAccents';
import { ArrowDown, Mail, Phone, Sparkles, ArrowRight, Code2, MapPin } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { lenisRef } from '../lib/lenis';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const devRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const sideCardRef = useRef<HTMLDivElement>(null);
  const lastBounceMap = useRef<Record<string, number>>({});

  // Mouse parallax on desktop
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const { innerWidth, innerHeight } = window;
      mousePos.current = {
        x: (e.clientX - innerWidth / 2) / 30,
        y: (e.clientY - innerHeight / 2) / 30,
      };
      if (devRef.current) {
        gsap.to(devRef.current, {
          x: -mousePos.current.x * 0.4,
          y: -mousePos.current.y * 0.3,
          duration: 0.6,
          ease: 'power2.out',
        });
      }
      if (characterRef.current) {
        gsap.to(characterRef.current, {
          x: mousePos.current.x * 0.45,
          y: mousePos.current.y * 0.35,
          duration: 0.5,
          ease: 'power2.out',
        });
      }
      if (sideCardRef.current) {
        gsap.to(sideCardRef.current, {
          x: mousePos.current.x * 0.2,
          y: mousePos.current.y * 0.2,
          duration: 0.6,
          ease: 'power2.out',
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP entrance timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set('.hero-sub-bar', { opacity: 0, y: -20 });
      gsap.set('.hero-letter', { opacity: 0, y: 70, rotationX: -80, transformOrigin: 'bottom center' });
      gsap.set('.hero-character-anchor', { opacity: 0, y: 90, scale: 0.9 });
      gsap.set('.hero-side-card', { opacity: 0, x: 40, scale: 0.95 });
      gsap.set('.hero-doodle', { opacity: 0, scale: 0, rotation: -20 });
      gsap.set('.hero-bottom-bar', { opacity: 0, y: 30 });

      const tl = gsap.timeline({ delay: 0.1 });

      // 1. Top bar
      tl.to('.hero-sub-bar', { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })

      // 2. D -> E -> V letters in background
        .to('.hero-letter', {
          opacity: 1,
          y: 0,
          rotationX: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: 'back.out(2)',
        }, '-=0.2')

      // 3. Character rises from bottom
        .to('.hero-character-anchor', {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.0,
          ease: 'elastic.out(1, 0.6)',
        }, '-=0.4')

      // 4. Compact side note slides in from the side
        .to('.hero-side-card', {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.65,
          ease: 'back.out(1.6)',
        }, '-=0.5')

      // 5. Doodles pop in
        .to('.hero-doodle', {
          opacity: 1,
          scale: 1,
          rotation: 0,
          stagger: 0.1,
          duration: 0.45,
          ease: 'back.out(2.5)',
        }, '-=0.4')

      // 6. Bottom bar slides up
        .to('.hero-bottom-bar', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.2');

      // Continuous gentle character floating
      gsap.to('.hero-character-anchor', {
        y: '-=10',
        duration: 2.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.5,
      });

      // ScrollTrigger parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          if (devRef.current) gsap.set(devRef.current, { y: p * -80 });
          if (characterRef.current) gsap.set(characterRef.current, { y: p * -40 });
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // ── Elegant, Slow Single Alphabet Ball Bounce with Anti-Spam Cooldown ──
  const handleSingleLetterBounce = (letterEl: HTMLElement, key: string) => {
    const now = Date.now();
    const lastTime = lastBounceMap.current[key] || 0;
    // 650ms cooldown prevents rapid hover spamming
    if (now - lastTime < 650) return;
    lastBounceMap.current[key] = now;

    gsap.killTweensOf(letterEl);

    const bounceTl = gsap.timeline();

    bounceTl
      // 1. Subtle, slow squash against ground
      .to(letterEl, {
        scaleY: 0.88,
        scaleX: 1.12,
        y: 4,
        transformOrigin: 'bottom center',
        duration: 0.16,
        ease: 'sine.in',
      })
      // 2. Smooth, elegant rise into air (gentle controlled height)
      .to(letterEl, {
        scaleY: 1.08,
        scaleX: 0.94,
        y: -12,
        duration: 0.28,
        ease: 'power2.out',
      })
      // 3. Graceful return to resting baseline
      .to(letterEl, {
        scaleY: 1,
        scaleX: 1,
        y: 0,
        duration: 0.45,
        ease: 'elastic.out(1.05, 0.45)',
      });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[96vh] sm:min-h-screen flex flex-col justify-between pt-16 sm:pt-24 pb-0 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Top Editorial Sub-bar — Centered on mobile crown above DEV */}
      <div className="hero-sub-bar flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1.5 sm:gap-2 pt-2 sm:pt-4 z-20 w-full text-center pointer-events-auto">
        
        {/* Mobile-optimized centered badge */}
        <div className="sm:hidden flex items-center justify-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#133e3e]/80 bg-[#e8e5de] px-3.5 py-1 rounded-full border border-[#133e3e]/20 hand-shadow-sm mx-auto">
          <Sparkles size={12} className="text-[#ea6c28]" />
          <span>Interactive Portfolio 2026 • India</span>
        </div>

        {/* Desktop left pill */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#133e3e]/70 bg-[#e8e5de] px-3.5 py-1.5 rounded-full border border-[#133e3e]/20 hand-shadow-sm">
          <Sparkles size={13} className="text-[#ea6c28]" />
          <span>Interactive Portfolio 2026</span>
        </div>

        {/* Desktop center availability pill */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-bold tracking-widest text-[#133e3e]/70">
          <span className="w-2 h-2 rounded-full bg-[#ea6c28] animate-pulse" />
          <span>AVAILABLE FOR PROJECTS &amp; CHALLENGES</span>
        </div>

        {/* Desktop right country */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#133e3e]/60 uppercase">
          <MapPin size={12} className="text-[#ea6c28]" />
          <span>INDIA</span>
        </div>
      </div>

      {/* ── Giant DEV in Background (Accessible to hover from all directions, with anti-spam cooldown!) ── */}
      <div
        ref={devRef}
        className="absolute inset-x-0 top-[10%] sm:top-[12%] flex items-start justify-center select-none z-10 pointer-events-none"
      >
        <h1
          className="font-display font-black leading-none tracking-tighter text-[#133e3e] opacity-[0.92] select-none pointer-events-none flex items-center justify-center"
          style={{ fontSize: 'clamp(6.5rem, 28vw, 22rem)' }}
        >
          <span
            onMouseEnter={(e) => handleSingleLetterBounce(e.currentTarget, 'D')}
            className="hero-letter inline-block hover:text-[#ea6c28] transition-colors cursor-pointer pointer-events-auto px-1 sm:px-2 py-4"
            title="Hover D to bounce!"
          >
            D
          </span>
          <span
            onMouseEnter={(e) => handleSingleLetterBounce(e.currentTarget, 'E')}
            className="hero-letter inline-block hover:text-[#ea6c28] transition-colors cursor-pointer pointer-events-auto px-1 sm:px-2 py-4"
            title="Hover E to bounce!"
          >
            E
          </span>
          <span
            onMouseEnter={(e) => handleSingleLetterBounce(e.currentTarget, 'V')}
            className="hero-letter inline-block hover:text-[#ea6c28] transition-colors cursor-pointer pointer-events-auto px-1 sm:px-2 py-4"
            title="Hover V to bounce!"
          >
            V
          </span>
        </h1>
      </div>

      {/* Whimsical doodles near DEV */}
      <div className="hero-doodle absolute top-16 sm:top-14 left-[8%] sm:left-[18%] z-0 hidden sm:block pointer-events-none">
        <HandStar className="w-7 h-7 text-[#ea6c28]" />
      </div>
      <div className="hero-doodle absolute top-16 sm:top-14 right-[10%] sm:right-[20%] z-0 hidden sm:block pointer-events-none">
        <span className="font-hand text-xl sm:text-2xl text-[#ea6c28] font-bold transform rotate-12 inline-block">
          Hi there! 👋
        </span>
      </div>

      {/* ── Main Hero Composition: Character on bottom + Small Compact Side Note on right ── */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-end justify-between gap-4 sm:gap-6 my-auto pt-12 sm:pt-20 lg:pt-24 pb-2 z-20 pointer-events-none">

        {/* Character anchored to bottom */}
        <div
          ref={characterRef}
          className="w-full lg:w-auto flex-1 flex justify-center lg:justify-start lg:pl-12 relative pointer-events-none"
        >
          <div className="hero-character-anchor relative w-[62vw] max-w-[220px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[400px] -mb-1 pointer-events-auto">
            <HeroCharacter className="w-full h-auto" />
          </div>
        </div>

        {/* ── Sleek, Small Compact Side Card ── */}
        <div
          ref={sideCardRef}
          className="hero-side-card w-full lg:w-auto lg:max-w-sm mb-3 sm:mb-4 lg:mb-10 z-20 pointer-events-auto"
        >
          <div className="bg-[#e8e5de]/95 backdrop-blur-sm border-2 border-[#133e3e] rounded-2xl p-3.5 sm:p-4 hand-shadow-sm space-y-2 text-left">
            
            {/* Small badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ea6c28]/15 border border-[#ea6c28]/40 text-[#ea6c28] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
              <Code2 size={12} />
              <span>Full-Stack Developer</span>
            </div>

            {/* Tagline */}
            <p className="font-heading font-bold text-xs sm:text-sm text-[#133e3e] leading-snug">
              {portfolioData.personalInfo.tagline}
            </p>

            <div className="w-24">
              <HandUnderline className="w-full h-2 text-[#ea6c28]" />
            </div>

            {/* Small description */}
            <p className="font-sans text-[11px] sm:text-xs text-[#133e3e]/75 font-medium leading-relaxed">
              {portfolioData.personalInfo.subTagline}
            </p>

            {/* Action buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-3 py-1.5 bg-[#ea6c28] hover:bg-[#cf5513] text-white font-display font-black text-xs rounded-xl border border-[#133e3e] hand-shadow-sm flex items-center gap-1.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Projects</span>
                <ArrowRight size={12} />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-3 py-1.5 bg-[#dedad3] hover:bg-white text-[#133e3e] font-display font-bold text-xs rounded-xl border border-[#133e3e] hand-shadow-sm transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Contact</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* ── Hero Bottom Bar (Links & Scroll Indicator) ── */}
      <div className="hero-bottom-bar grid grid-cols-2 sm:grid-cols-3 items-end gap-4 py-3 sm:py-4 border-t-2 border-[#133e3e]/15 z-20 pointer-events-auto">

        {/* Name + Phone */}
        <div className="flex flex-col text-left">
          <span className="font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase text-[#133e3e]">
            {portfolioData.personalInfo.name}
          </span>
          <a
            href={portfolioData.personalInfo.socials.phone}
            className="font-sans text-xs sm:text-sm font-semibold text-[#133e3e]/80 hover:text-[#ea6c28] flex items-center gap-1.5 transition-colors mt-0.5"
          >
            <Phone size={12} className="text-[#ea6c28]" />
            <span className="truncate">{portfolioData.personalInfo.phone}</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="col-span-2 sm:col-span-1 flex justify-center order-last sm:order-none mt-2 sm:mt-0">
          <button
            onClick={() => scrollToSection('about')}
            className="group flex flex-col items-center gap-1 text-xs font-bold tracking-widest text-[#133e3e] hover:text-[#ea6c28] transition-colors cursor-pointer"
            aria-label="Scroll to About section"
          >
            <span className="font-display">↓ SCROLL</span>
            <div className="w-7 h-7 rounded-full border-2 border-[#133e3e] group-hover:border-[#ea6c28] group-hover:bg-[#ea6c28]/10 flex items-center justify-center transition-all animate-bounce">
              <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>

        {/* Email */}
        <div className="flex flex-col text-right">
          <span className="font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase text-[#133e3e]">
            Email
          </span>
          <a
            href={portfolioData.personalInfo.socials.email}
            className="font-sans text-xs sm:text-sm font-semibold text-[#133e3e]/80 hover:text-[#ea6c28] flex items-center justify-end gap-1.5 transition-colors mt-0.5"
          >
            <Mail size={12} className="text-[#ea6c28] shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-none">{portfolioData.personalInfo.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
