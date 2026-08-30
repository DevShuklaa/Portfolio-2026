import React from 'react';

// Hand-drawn scribble underline
export const HandUnderline: React.FC<{ className?: string; color?: string }> = ({ 
  className = "w-32 h-3", 
  color = "#ea6c28" 
}) => (
  <svg 
    viewBox="0 0 200 20" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    preserveAspectRatio="none"
  >
    <path 
      d="M3 14C45 6 155 4 197 12C140 18 60 16 12 18" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </svg>
);

// Hand-drawn spark / star
export const HandStar: React.FC<{ className?: string; color?: string }> = ({ 
  className = "w-6 h-6", 
  color = "#ea6c28" 
}) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20 2V38M2 20H38M7 7L33 33M7 33L33 7" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
);

// Hand-drawn circle accent
export const HandCircle: React.FC<{ className?: string; color?: string }> = ({
  className = "w-12 h-12",
  color = "#ea6c28"
}) => (
  <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path 
      d="M30 5C45 4 56 16 55 31C54 46 42 56 27 55C12 54 4 41 5 26C6 11 19 4 33 5C41 5.5 48 10 50 16" 
      stroke={color} 
      strokeWidth="3" 
      strokeLinecap="round" 
    />
  </svg>
);

// Hand-drawn arrow
export const HandArrow: React.FC<{ className?: string; color?: string }> = ({
  className = "w-16 h-8",
  color = "#133e3e"
}) => (
  <svg viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path 
      d="M5 20C25 18 55 12 72 22M72 22L58 10M72 22L60 34" 
      stroke={color} 
      strokeWidth="3.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </svg>
);

// Screw Rivet with hanging loop hardware
export const ScrewRivet: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="w-4 h-4 rounded-full bg-[#dedad3] border-2 border-[#133e3e] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.2)] flex items-center justify-center">
      <div className="w-2.5 h-0.5 bg-[#133e3e] transform rotate-45"></div>
    </div>
  </div>
);

// Retro Halftone Microphone Sticker from Page 3 of PDF
export const HalftoneMicBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`inline-block bg-[#dedad3] border-2 border-[#133e3e] rounded-xl p-2 hand-shadow transform rotate-6 ${className}`}>
    <div className="flex items-center gap-2">
      <svg className="w-6 h-6 text-[#ea6c28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" x2="12" y1="19" y2="22"/>
      </svg>
      <span className="font-display font-extrabold text-xs tracking-wider text-[#133e3e]">DEV • 2026</span>
    </div>
  </div>
);
