import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ContactCharacter } from './ContactCharacter';
import { ContactForm } from './ContactForm';
import { HandUnderline, HandStar } from './HandDrawnAccents';
import { Mail, Phone, FileText, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { gsap, ScrollTrigger } from '../lib/gsap';

interface ContactProps {
  onOpenResumeModal?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResumeModal }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header wipe from left with reverse on scroll-back
      gsap.fromTo(
        '.contact-heading',
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Underline draw
      gsap.fromTo(
        '.contact-underline',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.25,
        }
      );

      // Left column — pops in from left (reverses when scrolling back!)
      gsap.fromTo(
        '.contact-left-col',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-main-grid',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Contact social cards stagger in from left
      gsap.fromTo(
        '.contact-badge-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: '.contact-left-col',
            start: 'top 80%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.2,
        }
      );

      // Right column form — slides in from right
      gsap.fromTo(
        '.contact-right-col',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-main-grid',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.15,
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="contact-heading flex flex-col items-center text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform rotate-2">
            Let's build together
          </span>
          <HandStar className="w-5 h-5 text-[#ea6c28]" />
        </div>

        <h2 className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-[#133e3e] leading-none">
          {portfolioData.contact.heading}
        </h2>

        <div className="contact-underline">
          <HandUnderline className="w-48 sm:w-72 h-4 text-[#ea6c28] mt-2" />
        </div>

        <p className="mt-4 font-sans text-base sm:text-lg text-[#133e3e]/80 max-w-lg font-medium">
          {portfolioData.contact.subheading}
        </p>
      </div>

      {/* Main Grid: Left (Character & Direct Channels) / Right (Validated Contact Form) */}
      <div className="contact-main-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

        {/* Left Column: 3D Character Head + Quick Social Channels */}
        <div className="contact-left-col lg:col-span-5 flex flex-col items-center lg:items-start space-y-8">

          {/* Character Head card */}
          <div className="w-full flex flex-col items-center bg-[#e8e5de] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-8 hand-shadow">
            <ContactCharacter className="w-full" />

            <div className="text-center mt-2">
              <span className="font-display font-black text-xl text-[#133e3e]">
                {portfolioData.personalInfo.name}
              </span>
              <p className="font-hand font-bold text-base text-[#ea6c28]">
                {portfolioData.contact.characterPoseText}
              </p>
            </div>
          </div>

          {/* Direct Contact Badges & Social Links */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">

            {/* Email Card */}
            <a
              href={portfolioData.personalInfo.socials.email}
              className="contact-badge-item flex items-center justify-between p-4 bg-[#e8e5de] hover:bg-white border-[3px] border-[#133e3e] rounded-2xl hand-shadow-sm hover:shadow-[6px_6px_0px_#ea6c28] transition-all transform hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-[#dedad3] border border-[#133e3e] flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-[#ea6c28]" />
                </div>
                <div className="truncate">
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-[#133e3e]/60 block">
                    Email Me
                  </span>
                  <span className="font-sans font-bold text-sm text-[#133e3e] truncate block">
                    {portfolioData.personalInfo.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-[#133e3e] opacity-40 group-hover:opacity-100 group-hover:text-[#ea6c28] shrink-0 transition-opacity" />
            </a>

            {/* Phone Card */}
            <a
              href={portfolioData.personalInfo.socials.phone}
              className="contact-badge-item flex items-center justify-between p-4 bg-[#e8e5de] hover:bg-white border-[3px] border-[#133e3e] rounded-2xl hand-shadow-sm hover:shadow-[6px_6px_0px_#ea6c28] transition-all transform hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#dedad3] border border-[#133e3e] flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#ea6c28]" />
                </div>
                <div>
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-[#133e3e]/60 block">
                    Mobile / WhatsApp
                  </span>
                  <span className="font-sans font-bold text-sm text-[#133e3e] block">
                    {portfolioData.personalInfo.phone}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-[#133e3e] opacity-40 group-hover:opacity-100 group-hover:text-[#ea6c28] shrink-0 transition-opacity" />
            </a>

            {/* Social Buttons Row */}
            <div className="grid grid-cols-3 gap-3 col-span-1 sm:col-span-2 lg:col-span-1">
              <a
                href={portfolioData.personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-badge-item flex flex-col items-center justify-center p-3 bg-[#e8e5de] hover:bg-white border-[3px] border-[#133e3e] rounded-2xl hand-shadow-sm hover:scale-105 transition-transform text-center"
              >
                <GithubIcon size={20} className="text-[#133e3e] mb-1" />
                <span className="font-display font-extrabold text-xs text-[#133e3e]">GitHub</span>
              </a>

              <a
                href={portfolioData.personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-badge-item flex flex-col items-center justify-center p-3 bg-[#e8e5de] hover:bg-white border-[3px] border-[#133e3e] rounded-2xl hand-shadow-sm hover:scale-105 transition-transform text-center"
              >
                <LinkedinIcon size={20} className="text-[#0077B5] mb-1" />
                <span className="font-display font-extrabold text-xs text-[#133e3e]">LinkedIn</span>
              </a>

              <button
                onClick={onOpenResumeModal}
                className="contact-badge-item flex flex-col items-center justify-center p-3 bg-[#ea6c28] hover:bg-[#cf5513] border-[3px] border-[#133e3e] rounded-2xl hand-shadow-sm hover:scale-105 transition-transform text-center text-white cursor-pointer"
              >
                <FileText size={20} className="mb-1" />
                <span className="font-display font-extrabold text-xs">Resume ↗</span>
              </button>
            </div>

          </div>

        </div>

        {/* Right Column: Contact Form */}
        <div className="contact-right-col lg:col-span-7">
          <ContactForm />
        </div>

      </div>
    </section>
  );
};
