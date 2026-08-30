import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { lenisRef } from '../lib/lenis';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#e8e5de] border-t-4 border-[#133e3e] py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="font-display font-black text-3xl tracking-tight text-[#133e3e] hover:text-[#ea6c28] transition-colors"
          >
            DEV
          </a>
          <p className="mt-1 font-heading font-semibold text-sm sm:text-base text-[#133e3e]/80">
            Coder by passion. Gamer by hobby. Problem solver by nature.
          </p>
          <span className="font-hand font-bold text-sm text-[#ea6c28] mt-1">
            Handcrafted with care &amp; clean code
          </span>
        </div>

        {/* Social Icons & Direct Links */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#dedad3] hover:bg-white text-[#133e3e] border-2 border-[#133e3e] hand-shadow-sm hover:scale-110 hover:-translate-y-1 transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>

          <a
            href={portfolioData.personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-[#dedad3] hover:bg-white text-[#133e3e] border-2 border-[#133e3e] hand-shadow-sm hover:scale-110 hover:-translate-y-1 transition-all"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>

          <a
            href={portfolioData.personalInfo.socials.email}
            className="p-2.5 rounded-xl bg-[#dedad3] hover:bg-white text-[#133e3e] border-2 border-[#133e3e] hand-shadow-sm hover:scale-110 hover:-translate-y-1 transition-all"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center md:text-right">
          <div className="text-xs font-sans text-[#133e3e]/70 font-semibold">
            © {new Date().getFullYear()} {portfolioData.personalInfo.name}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-[#ea6c28] text-white border-2 border-[#133e3e] hand-shadow-sm hover:bg-[#cf5513] transition-all transform hover:-translate-y-1 cursor-pointer flex items-center gap-1 text-xs font-display font-extrabold"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
            <span className="hidden sm:inline">TOP</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
