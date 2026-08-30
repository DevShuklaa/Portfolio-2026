import React from 'react';

export const PaperNoise: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {/* SVG noise texture */}
      <svg className="w-full h-full opacity-[0.035] contrast-125" xmlns="http://www.w3.org/2000/svg">
        <filter id="paper-noise-filter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.8" 
            numOctaves="4" 
            stitchTiles="stitch" 
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-noise-filter)" />
      </svg>
      {/* Very faint sketchbook fiber specks */}
      <div className="absolute inset-0 bg-repeat paper-texture opacity-40" />
    </div>
  );
};
