import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './SocialIcons';
import { gsap } from '../lib/gsap';

interface ContactCharacterProps {
  className?: string;
}

export const ContactCharacter: React.FC<ContactCharacterProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle floating animation on character
      gsap.to(imgRef.current, {
        y: -10,
        rotation: 1.5,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      // 3 Social Logo Dots subtle bounce wave
      gsap.to('.contact-social-dot', {
        y: -6,
        stagger: {
          each: 0.18,
          repeat: -1,
          yoyo: true,
        },
        duration: 1.2,
        ease: 'power1.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`relative flex flex-col items-center select-none ${className}`}>
      
      {/* 3 Interactive Dots with GitHub, LinkedIn, and WhatsApp Logos */}
      <div className="flex items-center gap-3 sm:gap-5 mb-5 z-10">
        
        {/* 1. GitHub Dot */}
        <a
          href={portfolioData.personalInfo.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-social-dot group relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#133e3e] hover:bg-[#ea6c28] text-white border-2 border-[#133e3e] flex items-center justify-center hand-shadow-sm hover:shadow-[0_0_15px_rgba(234,108,40,0.5)] transform hover:scale-125 hover:-translate-y-1 transition-all cursor-pointer"
          title="GitHub Profile"
          aria-label="GitHub Profile"
        >
          <GithubIcon size={18} className="group-hover:scale-110 transition-transform" />
          {/* Tooltip */}
          <span className="absolute -top-7 px-2 py-0.5 bg-[#133e3e] text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
            GitHub
          </span>
        </a>

        {/* 2. LinkedIn Dot (Center, slightly elevated) */}
        <a
          href={portfolioData.personalInfo.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-social-dot group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#133e3e] hover:bg-[#0077b5] text-white border-2 border-[#133e3e] -translate-y-1.5 flex items-center justify-center hand-shadow-sm hover:shadow-[0_0_15px_rgba(0,119,181,0.5)] transform hover:scale-125 hover:-translate-y-2.5 transition-all cursor-pointer"
          title="LinkedIn Profile"
          aria-label="LinkedIn Profile"
        >
          <LinkedinIcon size={20} className="group-hover:scale-110 transition-transform" />
          {/* Tooltip */}
          <span className="absolute -top-7 px-2 py-0.5 bg-[#133e3e] text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
            LinkedIn
          </span>
        </a>

        {/* 3. WhatsApp Dot */}
        <a
          href={`https://wa.me/${portfolioData.personalInfo.phone.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-social-dot group relative w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#133e3e] hover:bg-[#25D366] text-white border-2 border-[#133e3e] flex items-center justify-center hand-shadow-sm hover:shadow-[0_0_15px_rgba(37,211,102,0.5)] transform hover:scale-125 hover:-translate-y-1 transition-all cursor-pointer"
          title="WhatsApp Chat"
          aria-label="WhatsApp Chat"
        >
          <WhatsappIcon size={18} className="group-hover:scale-110 transition-transform" />
          {/* Tooltip */}
          <span className="absolute -top-7 px-2 py-0.5 bg-[#133e3e] text-white text-[10px] font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-sm">
            WhatsApp
          </span>
        </a>

      </div>

      {/* Real 3D Character PNG */}
      <div className="w-36 sm:w-48 md:w-56 mx-auto">
        <img
          ref={imgRef}
          src="/character.png"
          alt="Devesh Shukla — friendly 3D character"
          className="w-full h-auto drop-shadow-[0_16px_24px_rgba(19,62,62,0.2)]"
          draggable={false}
        />
      </div>
    </div>
  );
};
