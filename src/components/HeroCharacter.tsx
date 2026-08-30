import React from 'react';

interface HeroCharacterProps {
  className?: string;
  mouseParallax?: { x: number; y: number };
}

export const HeroCharacter: React.FC<HeroCharacterProps> = ({
  className = '',
  mouseParallax = { x: 0, y: 0 },
}) => {
  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        transform: `translate3d(${mouseParallax.x * 0.4}px, ${mouseParallax.y * 0.4}px, 0)`,
        transition: 'transform 0.2s cubic-bezier(0.2, 0, 0, 1)',
      }}
    >
      {/* Real 3D Character PNG — waving pose */}
      <img
        src="/character.png"
        alt="Devesh Shukla — 3D cartoon character waving hello"
        className="w-full h-auto drop-shadow-[0_24px_32px_rgba(19,62,62,0.22)] animate-float"
        draggable={false}
      />

      {/* Playful Floating Badge */}
      <div className="absolute -bottom-2 right-4 bg-[#dedad3] border-2 border-[#133e3e] px-3 py-1 rounded-full hand-shadow-sm transform rotate-6 hidden sm:flex items-center gap-1.5 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[#ea6c28] animate-ping" />
        <span className="font-hand font-bold text-sm text-[#133e3e]">Coding &amp; Gaming</span>
      </div>
    </div>
  );
};
