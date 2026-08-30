import React, { useState, useEffect, useRef } from 'react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { HandUnderline, HandStar, HalftoneMicBadge } from './HandDrawnAccents';
import { X, ExternalLink, Sparkles, CheckCircle2, Code2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { gsap, ScrollTrigger } from '../lib/gsap';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading with bidirectional scroll
      gsap.fromTo(
        '.projects-heading',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-heading',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Hanging wire bar
      gsap.fromTo(
        '.projects-wire',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.75,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.projects-wire',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Wire hook dots
      gsap.fromTo(
        '.projects-wire-dot',
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(3)',
          scrollTrigger: {
            trigger: '.projects-wire',
            start: 'top 85%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.35,
        }
      );

      // Top board — drops from above with swing (reverses on scroll back!)
      gsap.fromTo(
        '.project-board-top',
        { opacity: 0, y: -70, rotation: -6, transformOrigin: 'top center' },
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          duration: 0.9,
          ease: 'elastic.out(1, 0.6)',
          scrollTrigger: {
            trigger: '.project-board-top',
            start: 'top 90%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Bottom left — swings from left
      gsap.fromTo(
        '.project-board-left',
        { opacity: 0, x: -70, rotation: -8, transformOrigin: 'top left' },
        {
          opacity: 1,
          x: 0,
          rotation: 0,
          duration: 0.85,
          ease: 'elastic.out(1, 0.65)',
          scrollTrigger: {
            trigger: '.project-board-left',
            start: 'top 92%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.15,
        }
      );

      // Bottom right — swings from right
      gsap.fromTo(
        '.project-board-right',
        { opacity: 0, x: 70, rotation: 8, transformOrigin: 'top right' },
        {
          opacity: 1,
          x: 0,
          rotation: 0,
          duration: 0.85,
          ease: 'elastic.out(1, 0.65)',
          scrollTrigger: {
            trigger: '.project-board-right',
            start: 'top 92%',
            toggleActions: 'play reverse play reverse',
          },
          delay: 0.25,
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Modal entrance
  useEffect(() => {
    if (selectedProject) {
      gsap.fromTo(
        '.project-modal-card',
        { opacity: 0, scale: 0.88, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.4)' }
      );
    }
  }, [selectedProject]);

  const project01 = portfolioData.projects[0];
  const project02 = portfolioData.projects[1];
  const project03 = portfolioData.projects[2];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Section Header */}
      <div className="projects-heading flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="font-hand font-bold text-xl sm:text-2xl text-[#ea6c28] transform -rotate-2">
              Featured Work
            </span>
            <HandStar className="w-5 h-5 text-[#ea6c28]" />
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#133e3e] leading-none">
            Projects Created<br className="hidden sm:inline" /> by me
          </h2>
          <HandUnderline className="w-64 sm:w-96 h-4 text-[#ea6c28] mt-3" />
        </div>

        <div className="mt-6 md:mt-0 flex items-center gap-4">
          <HalftoneMicBadge className="hidden sm:inline-block" />
          <p className="font-sans text-sm sm:text-base text-[#133e3e]/70 max-w-xs font-medium">
            Interactive projects engineered with clean architecture, modern frameworks, and algorithmic rigor.
          </p>
        </div>
      </div>

      {/* Hanging Wire Bar */}
      <div className="projects-wire hidden md:block w-full h-1 bg-[#133e3e] mb-12 relative">
        <div className="projects-wire-dot absolute -top-2 left-1/4 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ea6c28] border-2 border-[#133e3e]" />
        <div className="projects-wire-dot absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ea6c28] border-2 border-[#133e3e]" />
        <div className="projects-wire-dot absolute -top-2 left-3/4 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ea6c28] border-2 border-[#133e3e]" />
      </div>

      {/* Desktop layout: top board centered, two below */}
      <div className="hidden md:flex flex-col gap-12 lg:gap-16">
        <div className="project-board-top w-full max-w-2xl mx-auto">
          {project01 && <ProjectCard project={project01} onOpenDetails={(p) => setSelectedProject(p)} />}
        </div>

        <div className="grid grid-cols-2 gap-8 lg:gap-12">
          <div className="project-board-left">
            {project02 && <ProjectCard project={project02} onOpenDetails={(p) => setSelectedProject(p)} />}
          </div>
          <div className="project-board-right">
            {project03 && <ProjectCard project={project03} onOpenDetails={(p) => setSelectedProject(p)} />}
          </div>
        </div>
      </div>

      {/* Mobile layout: vertical chain */}
      <div className="md:hidden flex flex-col items-center gap-10">
        {portfolioData.projects.map((project, idx) => (
          <div key={project.id} className="w-[92%] max-w-md relative flex flex-col items-center">
            {idx > 0 && <div className="w-[3px] h-8 bg-[#133e3e] mb-2 -mt-4" />}
            <ProjectCard project={project} onOpenDetails={(p) => setSelectedProject(p)} />
          </div>
        ))}
      </div>

      {/* Mobile Mic badge */}
      <div className="sm:hidden flex justify-center mt-10">
        <HalftoneMicBadge />
      </div>

      {/* ── Project Case Study Modal ── */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#133e3e]/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal-card relative bg-[#e8e5de] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-10 max-w-2xl w-full hand-shadow-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-[#dedad3] border-2 border-[#133e3e] text-[#133e3e] hover:bg-[#ea6c28] hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <span className="font-display font-black text-sm uppercase px-3 py-1 bg-[#ea6c28] text-white rounded-full border border-[#133e3e]">
                {selectedProject.number}
              </span>
              <span className="font-hand font-bold text-lg text-[#ea6c28]">Case Study &amp; Architecture</span>
            </div>

            <h3 className="font-display font-black text-3xl sm:text-4xl text-[#133e3e] tracking-tight">
              {selectedProject.title}
            </h3>

            <p className="mt-4 font-sans text-base sm:text-lg text-[#133e3e]/90 font-medium leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            {/* Technologies */}
            <div className="mt-6 pt-6 border-t-2 border-[#133e3e]/15">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#133e3e] mb-3 flex items-center gap-2">
                <Code2 size={16} className="text-[#ea6c28]" />
                Technologies &amp; Architecture:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-xs sm:text-sm font-bold bg-[#dedad3] text-[#133e3e] px-3.5 py-1.5 rounded-xl border border-[#133e3e] hand-shadow-sm flex items-center gap-1.5"
                  >
                    <CheckCircle2 size={13} className="text-[#ea6c28]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t-2 border-[#133e3e]/15 flex items-center justify-end gap-3 flex-wrap">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#dedad3] hover:bg-white text-[#133e3e] font-display font-bold border-2 border-[#133e3e] hand-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <GithubIcon size={18} />
                  <span>GitHub Repo</span>
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ea6c28] hover:bg-[#cf5513] text-white font-display font-bold border-2 border-[#133e3e] hand-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink size={18} />
                  <span>Live Preview ↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
