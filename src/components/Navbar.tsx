import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Menu, X, FileText } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { lenisRef } from '../lib/lenis';

interface NavbarProps {
  onOpenResumeModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // GSAP entrance — slides down on page load
  useEffect(() => {
    gsap.set(navRef.current, { y: -100, opacity: 0 });
    gsap.to(navRef.current, {
      y: 0, opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.1,
    });

    // Stagger nav links in
    gsap.fromTo('.nav-link-item',
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, stagger: 0.06, duration: 0.4, ease: 'power2.out', delay: 0.5 }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = portfolioData.navLinks.map(l => l.href.substring(1));
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    if (isMobileMenuOpen) {
      gsap.fromTo('.mobile-nav-link',
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, stagger: 0.06, duration: 0.4, ease: 'power3.out', delay: 0.1 }
      );
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(element, { offset: -72 });
      } else {
        const y = element.getBoundingClientRect().top + window.pageYOffset - 72;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* ── Completely Transparent Navbar ── */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-transparent backdrop-blur-[2px] py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2 select-none"
            aria-label="Devesh Shukla - Home"
          >
            <span className="font-display font-black text-2xl sm:text-3xl tracking-tight text-[#133e3e] group-hover:text-[#ea6c28] transition-colors">
              DEV
            </span>
            <span className="hidden sm:inline-block w-2 h-2 rounded-full bg-[#ea6c28] group-hover:scale-125 transition-transform" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-[#dedad3]/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#133e3e]/15 hand-shadow-sm" aria-label="Main navigation">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`nav-link-item relative px-3 py-1 text-sm font-bold tracking-wide transition-all rounded-full ${
                    isActive
                      ? 'text-[#ea6c28] bg-[#ea6c28]/10'
                      : 'text-[#133e3e] hover:text-[#ea6c28] hover:bg-[#133e3e]/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#ea6c28] rounded-full" />
                  )}
                </a>
              );
            })}

            {/* Resume Button */}
            <a
              href={portfolioData.personalInfo.resumeUrl}
              onClick={(e) => {
                if (onOpenResumeModal) { e.preventDefault(); onOpenResumeModal(); }
              }}
              className="nav-link-item ml-2 inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-extrabold text-white bg-[#133e3e] hover:bg-[#ea6c28] rounded-full border border-[#133e3e] transition-all transform hover:-translate-y-0.5 hand-shadow-sm"
            >
              <span>RESUME</span>
              <span>↗</span>
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#133e3e] bg-[#e8e5de]/90 backdrop-blur-sm border-2 border-[#133e3e] rounded-xl hand-shadow-sm hover:bg-[#ea6c28] hover:text-white transition-colors focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 md:hidden bg-[#dedad3] flex flex-col justify-between p-6 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Top header inside mobile menu */}
        <div className="flex items-center justify-between pb-6 border-b-2 border-[#133e3e]/20">
          <span className="font-display font-extrabold text-3xl text-[#133e3e]">DEV</span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-[#133e3e] bg-[#e8e5de] border-2 border-[#133e3e] rounded-xl hand-shadow-sm"
            aria-label="Close navigation"
          >
            <X size={26} />
          </button>
        </div>

        {/* Menu links */}
        <nav className="flex flex-col gap-5 py-8 my-auto" aria-label="Mobile navigation">
          {portfolioData.navLinks.map((link, idx) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`mobile-nav-link font-display font-black text-3xl sm:text-4xl tracking-tight transition-transform flex items-center justify-between ${
                  isActive ? 'text-[#ea6c28] translate-x-2' : 'text-[#133e3e] hover:text-[#ea6c28]'
                }`}
              >
                <span>{link.label.toUpperCase()}</span>
                <span className="font-sans text-sm font-semibold opacity-40">0{idx + 1}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile menu footer */}
        <div className="pt-6 border-t-2 border-[#133e3e]/20 flex flex-col gap-4">
          <a
            href={portfolioData.personalInfo.resumeUrl}
            onClick={(e) => {
              if (onOpenResumeModal) {
                e.preventDefault();
                onOpenResumeModal();
                setIsMobileMenuOpen(false);
              }
            }}
            className="w-full py-3.5 bg-[#ea6c28] text-white text-center font-display font-bold text-lg rounded-xl border-2 border-[#133e3e] hand-shadow flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <FileText size={20} />
            <span>VIEW RESUME ↗</span>
          </a>

          <div className="flex justify-between items-center text-xs text-[#133e3e]/70 pt-2 font-medium">
            <span>{portfolioData.personalInfo.email}</span>
            <span>{portfolioData.personalInfo.phone}</span>
          </div>
        </div>
      </div>
    </>
  );
};
