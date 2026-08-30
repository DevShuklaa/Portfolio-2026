import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'project' | 'text' | 'dev'>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const posRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on devices with a mouse/pointer (not touch-only)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const checkPointer = () => {
      setIsEnabled(mediaQuery.matches && window.innerWidth >= 768);
    };
    checkPointer();
    mediaQuery.addEventListener('change', checkPointer);
    window.addEventListener('resize', checkPointer);

    return () => {
      mediaQuery.removeEventListener('change', checkPointer);
      window.removeEventListener('resize', checkPointer);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const devLetterEl = target.closest('.hero-letter, [data-cursor="dev"]');
      const projectEl = target.closest('[data-cursor="project"]');
      const clickEl = target.closest('button, a, [role="button"], [data-cursor="click"], input[type="submit"], .about-interest');
      const textEl = target.closest('input, textarea');

      if (devLetterEl) {
        setCursorType('dev');
        setCursorText('');
      } else if (projectEl) {
        setCursorType('project');
        setCursorText('VIEW');
      } else if (clickEl) {
        setCursorType('pointer');
        setCursorText('');
      } else if (textEl) {
        setCursorType('text');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth trailing ring animation loop
    const animateTrailing = () => {
      const dx = posRef.current.x - trailingRef.current.x;
      const dy = posRef.current.y - trailingRef.current.y;
      trailingRef.current.x += dx * 0.22;
      trailingRef.current.y += dy * 0.22;
      setTrailingPos({ x: trailingRef.current.x, y: trailingRef.current.y });
      rafId.current = requestAnimationFrame(animateTrailing);
    };
    rafId.current = requestAnimationFrame(animateTrailing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isEnabled]);

  if (!isEnabled || !isVisible) return null;

  return (
    <>
      {/* Outer trailing ring / hover expanding circle */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursorType === 'dev' ? (
          // Extra large glowing circle when hovering DEV alphabets!
          <div className="w-14 h-14 rounded-full border-2 border-[#ea6c28] bg-[#ea6c28]/25 shadow-[0_0_20px_rgba(234,108,40,0.5)] transition-all duration-200 transform scale-125 flex items-center justify-center animate-pulse" />
        ) : cursorType === 'project' ? (
          <div className="bg-[#ea6c28] text-white text-[10px] font-extrabold tracking-widest px-3 py-1.5 rounded-full border-2 border-[#133e3e] shadow-[3px_3px_0px_#133e3e] transform scale-110 animate-pulse">
            {cursorText} ↗
          </div>
        ) : cursorType === 'pointer' ? (
          <div className="w-10 h-10 rounded-full border-2 border-[#ea6c28] bg-[#ea6c28]/20 shadow-[0_0_12px_rgba(234,108,40,0.35)] transition-all duration-200 transform scale-110" />
        ) : cursorType === 'text' ? (
          <div className="w-0.5 h-6 bg-[#133e3e] opacity-75" />
        ) : (
          <div className="w-7 h-7 rounded-full border-2 border-[#133e3e]/40 transition-all duration-150" />
        )}
      </div>

      {/* Center sharp dot cursor */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          className={`rounded-full transition-all duration-150 ${
            cursorType === 'dev'
              ? 'w-3 h-3 bg-[#ea6c28] shadow-[0_0_8px_#ea6c28]'
              : cursorType === 'pointer'
              ? 'w-2 h-2 bg-[#ea6c28]'
              : cursorType === 'project'
              ? 'w-0 h-0 opacity-0'
              : 'w-2.5 h-2.5 bg-[#ea6c28] border border-[#133e3e] shadow-sm'
          }`}
        />
      </div>
    </>
  );
};
