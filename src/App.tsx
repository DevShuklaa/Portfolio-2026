import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './lib/gsap';
import { lenisRef } from './lib/lenis';
import { PaperNoise } from './components/PaperNoise';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhatIDo } from './components/WhatIDo';
import { Projects } from './components/Projects';
import { Technologies } from './components/Technologies';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    // --- Lenis smooth scroll setup ---
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // Store globally so Navbar / Hero can call lenis.scrollTo()
    lenisRef.current = lenis;

    // Sync Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (most accurate)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Disable Lenis on modal open so background doesn't scroll
    if (isResumeModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(() => lenis.raf);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pause/resume Lenis when modal opens/closes
  useEffect(() => {
    if (lenisRef.current) {
      isResumeModalOpen ? lenisRef.current.stop() : lenisRef.current.start();
    }
  }, [isResumeModalOpen]);

  return (
    <div className="relative min-h-screen bg-[#dedad3] text-[#133e3e] selection:bg-[#ea6c28] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Paper Texture Overlay */}
      <PaperNoise />

      {/* Interactive Desktop Cursor */}
      <CustomCursor />

      {/* Fixed Navbar */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Single-Page Scroll Story */}
      <main className="relative z-10">
        <Hero />
        <About />
        <WhatIDo />
        <Projects />
        <Technologies />
        <Journey />
        <Contact onOpenResumeModal={() => setIsResumeModalOpen(true)} />
      </main>

      <Footer />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
};

export default App;
