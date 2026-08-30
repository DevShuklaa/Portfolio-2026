import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { X, Printer, Copy, Check, FileText, ExternalLink, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumeText = `
DEVESH SHUKLA
Full-Stack Developer & AI Solutions Engineer
Location: India | Email: ${portfolioData.personalInfo.email} | Phone: ${portfolioData.personalInfo.phone}
GitHub: ${portfolioData.personalInfo.socials.github}
LinkedIn: ${portfolioData.personalInfo.socials.linkedin}

--- SUMMARY ---
Creative and detail-oriented Full-Stack Developer specializing in modern web applications, AI integrations (Grok, Groq), Chrome extensions, and scalable MERN architectures.

--- FEATURED PROJECTS ---
1. SUAI (React, JavaScript, Firebase, Grok API, REST APIs)
   - AI-powered application providing an intelligent and interactive user experience.
   - Focused on fast, practical, and intuitive AI workflows.

2. CodeHelp V2 (JavaScript, Chrome Extension API, Groq API, AI, Shadow DOM)
   - AI-powered Chrome extension assisting developers with coding and technical interview prep.
   - Live problem hints, explanations, debugging, and solution reviews across LeetCode, CodeChef & HackerRank.

3. PSquare (React, Node.js, Express.js, MongoDB, REST APIs, JWT, Cloudinary)
   - Full-stack social-commerce platform enabling storefront creation, social posts, and product discovery.

--- TECHNICAL SKILLS ---
- Languages & Frontend: JavaScript, TypeScript, React, Tailwind CSS, HTML5, CSS3
- Backend & Databases: Node.js, Express.js, MongoDB, Firebase, REST APIs, JWT
- AI & Tools: Grok API, Groq API, Chrome Extension API, Git, GitHub, Figma, VS Code
    `.trim();

    navigator.clipboard.writeText(resumeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#133e3e]/75 backdrop-blur-sm animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        className="relative bg-[#e8e5de] border-4 border-[#133e3e] rounded-3xl p-5 sm:p-8 md:p-10 max-w-3xl w-full hand-shadow-lg max-h-[90vh] overflow-y-auto overscroll-contain my-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ scrollbarWidth: 'thin' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#dedad3] border-2 border-[#133e3e] text-[#133e3e] hover:bg-[#ea6c28] hover:text-white transition-colors cursor-pointer z-20 shadow-sm"
          aria-label="Close resume modal"
        >
          <X size={20} />
        </button>

        {/* Action Header Bar with 3D Character Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[#133e3e]/15 pr-12 sm:pr-0">
          <div className="flex items-center gap-3.5">
            
            {/* 3D Character Avatar */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#dedad3] border-3 border-[#133e3e] overflow-hidden hand-shadow-sm shrink-0 flex items-end justify-center">
              <img
                src="/character.png"
                alt="Devesh Shukla"
                className="w-full h-full object-cover object-top scale-110 translate-y-1"
              />
              <div className="absolute bottom-0 inset-x-0 h-1.5 bg-[#ea6c28]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-hand font-bold text-sm sm:text-base text-[#ea6c28]">
                  Official Curriculum Vitae
                </span>
                <span className="w-2 h-2 rounded-full bg-[#ea6c28] animate-pulse" />
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#133e3e] leading-tight">
                {portfolioData.personalInfo.name}
              </h3>
            </div>
          </div>

          {/* On-Spot Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3.5 py-2 bg-[#dedad3] hover:bg-white text-[#133e3e] font-display font-bold text-xs rounded-xl border-2 border-[#133e3e] hand-shadow-sm flex items-center gap-1.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              title="Copy text version"
            >
              {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-[#ea6c28] hover:bg-[#cf5513] text-white font-display font-extrabold text-xs rounded-xl border-2 border-[#133e3e] hand-shadow-sm flex items-center gap-1.5 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              title="Print or save as PDF"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* ── Printable Resume Body ── */}
        <div className="mt-6 space-y-6 text-[#133e3e] font-sans">
          
          {/* Header Info Banner */}
          <div className="bg-[#dedad3] border-2 border-[#133e3e] rounded-2xl p-4 sm:p-5 hand-shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-display font-black text-xl text-[#133e3e]">
                  Full-Stack Developer &amp; AI Builder
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-[#ea6c28] mt-0.5">
                  React • Node.js • Grok / Groq API • Chrome Extensions • MERN Stack
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-4 mt-3 border-t border-[#133e3e]/15 text-xs font-semibold text-[#133e3e]/85">
              <a href={portfolioData.personalInfo.socials.email} className="flex items-center gap-1.5 hover:text-[#ea6c28] transition-colors">
                <Mail size={13} className="text-[#ea6c28] shrink-0" />
                <span className="truncate">{portfolioData.personalInfo.email}</span>
              </a>
              <a href={portfolioData.personalInfo.socials.phone} className="flex items-center gap-1.5 hover:text-[#ea6c28] transition-colors">
                <Phone size={13} className="text-[#ea6c28] shrink-0" />
                <span>{portfolioData.personalInfo.phone}</span>
              </a>
              <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#ea6c28] transition-colors">
                <GithubIcon size={13} className="text-[#133e3e] shrink-0" />
                <span>github.com/DevShuklaa</span>
              </a>
              <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#ea6c28] transition-colors">
                <LinkedinIcon size={13} className="text-[#0077B5] shrink-0" />
                <span>LinkedIn Profile ↗</span>
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h5 className="font-display font-black text-xs uppercase tracking-wider text-[#ea6c28] mb-1.5">
              Professional Summary
            </h5>
            <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#133e3e]/90 bg-[#dedad3] border border-[#133e3e]/20 p-3.5 rounded-xl">
              Creative Full-Stack Developer with hands-on expertise building AI-powered web applications (Grok API, Groq API), high-utility developer Chrome extensions, and full-stack social commerce systems. Passionate about solving real problems with clean code, intuitive UX, and robust architectures.
            </p>
          </div>

          {/* Featured Projects */}
          <div>
            <h5 className="font-display font-black text-xs uppercase tracking-wider text-[#ea6c28] mb-2.5">
              Key Projects
            </h5>
            <div className="space-y-3">
              {portfolioData.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-[#dedad3] border-2 border-[#133e3e] rounded-2xl p-4 hand-shadow-sm hover:shadow-[6px_6px_0px_#ea6c28] transition-all"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h6 className="font-display font-black text-base sm:text-lg text-[#133e3e]">
                      {proj.title}
                    </h6>
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#ea6c28] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Repository</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-[#133e3e]/90 font-medium mt-1 leading-relaxed">
                    {proj.fullDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-[#133e3e]/10">
                    {proj.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-bold bg-[#e8e5de] text-[#133e3e] px-2.5 py-0.5 rounded-lg border border-[#133e3e]/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Grid */}
          <div>
            <h5 className="font-display font-black text-xs uppercase tracking-wider text-[#ea6c28] mb-2">
              Technical Arsenal
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#dedad3] border border-[#133e3e]/20 rounded-xl p-3">
                <span className="font-display font-bold text-xs text-[#133e3e] block mb-1">
                  Frontend
                </span>
                <p className="text-xs text-[#133e3e]/80 font-medium">
                  React, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3, Chrome Extensions
                </p>
              </div>

              <div className="bg-[#dedad3] border border-[#133e3e]/20 rounded-xl p-3">
                <span className="font-display font-bold text-xs text-[#133e3e] block mb-1">
                  Backend &amp; Database
                </span>
                <p className="text-xs text-[#133e3e]/80 font-medium">
                  Node.js, Express.js, MongoDB, Firebase, REST APIs, JWT, Cloudinary
                </p>
              </div>

              <div className="bg-[#dedad3] border border-[#133e3e]/20 rounded-xl p-3">
                <span className="font-display font-bold text-xs text-[#133e3e] block mb-1">
                  AI &amp; Developer Tools
                </span>
                <p className="text-xs text-[#133e3e]/80 font-medium">
                  Grok API, Groq API, Git, GitHub, VS Code, Figma, Shadow DOM
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-5 border-t-2 border-[#133e3e]/15 flex items-center justify-between flex-wrap gap-3">
          <span className="font-hand font-bold text-sm text-[#ea6c28]">
            Generated live on-the-spot • Devesh Shukla
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#dedad3] text-[#133e3e] font-display font-bold text-xs rounded-xl border-2 border-[#133e3e] hover:bg-white transition-colors"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2 bg-[#ea6c28] hover:bg-[#cf5513] text-white font-display font-extrabold text-xs rounded-xl border-2 border-[#133e3e] hand-shadow-sm flex items-center gap-1.5 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Printer size={14} />
              <span>Print / Download PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
