import React, { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ScrewRivet } from './HandDrawnAccents';
import { ExternalLink, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenDetails: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  return (
    <div 
      className="relative flex flex-col items-center group select-none w-full"
      data-cursor="project"
    >
      {/* Hanging Strings from top on Desktop/Tablet */}
      <div className="w-full flex justify-between px-12 sm:px-16 pointer-events-none relative z-0">
        <div className="w-[3px] h-12 sm:h-16 bg-[#133e3e] shadow-sm transform -translate-y-full absolute top-0 left-12 sm:left-16" />
        <div className="w-[3px] h-12 sm:h-16 bg-[#133e3e] shadow-sm transform -translate-y-full absolute top-0 right-12 sm:right-16" />
      </div>

      {/* Main Orange Hanging Board */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onOpenDetails(project)}
        style={{
          transform: isHovered 
            ? `translateY(-8px) rotate(${project.hangingAngle ? project.hangingAngle * 1.5 : 0}deg) scale(1.02)` 
            : `rotate(${project.hangingAngle || 0}deg)`,
          transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
        className="w-full relative bg-[#ea6c28] border-4 border-[#133e3e] rounded-3xl p-6 sm:p-8 hand-shadow cursor-pointer transition-all duration-300 hover:shadow-[12px_12px_0px_#133e3e] overflow-hidden"
      >
        {/* Two Screw Rivet Attachments at Top (Matching Page 3 PDF) */}
        <div className="absolute top-4 left-6 z-20">
          <ScrewRivet />
        </div>
        <div className="absolute top-4 right-6 z-20">
          <ScrewRivet />
        </div>

        {/* Board Top Header */}
        <div className="flex items-center justify-between pt-2 pb-4 border-b-2 border-[#133e3e]/20 text-[#133e3e]">
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-sm sm:text-base tracking-widest uppercase bg-[#e8e5de] px-3 py-1 rounded-full border-2 border-[#133e3e] hand-shadow-sm">
              {project.number}
            </span>
            {project.featured && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider bg-[#133e3e] text-white px-2.5 py-1 rounded-full">
                <Sparkles size={11} className="text-[#ea6c28]" />
                Featured
              </span>
            )}
          </div>

          <span className="font-hand font-bold text-lg sm:text-xl text-[#e8e5de]">
            Click to expand ↗
          </span>
        </div>

        {/* Project Title & Short Description */}
        <div className="my-5">
          <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#e8e5de] tracking-tight group-hover:text-white transition-colors">
            {project.title}
          </h3>
          
          <p className="mt-3 font-sans text-sm sm:text-base text-white/95 font-medium leading-relaxed bg-[#133e3e]/20 p-3.5 rounded-2xl border border-white/20">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-2 my-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-bold bg-[#e8e5de] text-[#133e3e] px-3 py-1 rounded-xl border border-[#133e3e] hand-shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom Bar: Action Links */}
        <div className="pt-4 border-t-2 border-[#133e3e]/20 flex items-center justify-between flex-wrap gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(project);
            }}
            className="inline-flex items-center gap-2 font-display font-extrabold text-sm sm:text-base text-[#133e3e] bg-[#e8e5de] hover:bg-white px-4 py-2 rounded-xl border-2 border-[#133e3e] hand-shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <span>VIEW PROJECT DETAILS</span>
            <span>→</span>
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 bg-[#e8e5de] hover:bg-white text-[#133e3e] rounded-xl border-2 border-[#133e3e] hand-shadow-sm transition-transform hover:scale-110"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GithubIcon size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 bg-[#133e3e] hover:bg-[#0c2b2b] text-[#e8e5de] rounded-xl border-2 border-[#133e3e] hand-shadow-sm transition-transform hover:scale-110"
                aria-label={`View ${project.title} live demo`}
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Mobile Accordion Toggle Helper */}
        <div className="sm:hidden mt-3 text-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMobileExpanded(!isMobileExpanded);
            }}
            className="text-xs font-bold text-white/90 underline flex items-center justify-center gap-1 mx-auto"
          >
            <span>{isMobileExpanded ? "Hide Full Story" : "Read Full Story"}</span>
            {isMobileExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          
          {isMobileExpanded && (
            <p className="mt-3 text-xs text-white/90 bg-[#133e3e]/30 p-3 rounded-xl text-left">
              {project.fullDescription}
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
