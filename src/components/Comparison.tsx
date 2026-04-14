'use client';

import { useState, useRef } from 'react';

// 9. OLD vs MODERN COMPARISON (Split Screen Slider)
export const Comparison = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((e.clientX - rect.left) / rect.width) * 100;
    pos = Math.max(0, Math.min(100, pos));
    setSliderPos(pos);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
    pos = Math.max(0, Math.min(100, pos));
    setSliderPos(pos);
  }

  return (
    <section className="w-full h-screen bg-[var(--black)] flex flex-col items-center justify-center py-20 px-4">
      <div className="text-center mb-10">
        <h2 className="display-text text-[var(--cream)] text-5xl md:text-7xl mb-2">08. Then & Now</h2>
        <p className="text-[var(--yellow)] font-bold uppercase tracking-widest">Drag to compare eras</p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full max-w-5xl h-[60vh] border-8 border-[var(--cream)] cursor-ew-resize overflow-hidden"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* Layer 1: Modern (Background) */}
        <div className="absolute inset-0 bg-[var(--yellow)] flex items-center justify-center overflow-hidden">
           <svg viewBox="0 0 400 400" className="h-full w-full max-w-[400px]">
              <polygon points="150,400 250,400 250,50 150,50" fill="var(--red)" />
              <rect x="180" y="50" width="40" height="300" fill="var(--orange)" />
              <circle cx="200" cy="120" r="40" fill="var(--black)" />
              {/* Digital-ish modern clock */}
              <rect x="180" y="110" width="40" height="20" fill="var(--cream)" />
           </svg>
           <h3 className="absolute right-10 bottom-10 display-text text-6xl text-[var(--red)] opacity-50">MODERN</h3>
        </div>

        {/* Layer 2: Vintage (Foreground clipped) */}
        <div 
          className="absolute inset-0 bg-[var(--navy)] flex items-center justify-center overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
           <svg viewBox="0 0 400 400" className="h-full w-full max-w-[400px]">
              <polygon points="100,400 300,400 250,150 150,150" fill="var(--black)" />
              <polygon points="150,150 250,150 200,50" fill="var(--cream)" />
              {/* Vintage details */}
              {[300, 350].map(y => <rect key={y} x="120" y={y} width="160" height="10" fill="var(--cream)" opacity="0.2" />)}
              <circle cx="200" cy="180" r="30" fill="var(--cream)" />
              <circle cx="200" cy="180" r="25" fill="var(--black)" />
              <line x1="200" y1="180" x2="200" y2="160" stroke="var(--cream)" strokeWidth="4" />
           </svg>
           <h3 className="absolute left-10 bottom-10 display-text text-6xl text-[var(--cream)] opacity-50">VINTAGE</h3>
        </div>

        {/* Divider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-[var(--cream)] pointer-events-none shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[var(--cream)] border-4 border-[var(--navy)] rounded-full flex items-center justify-center">
             <div className="w-1 h-4 bg-[var(--navy)] mx-[1px]" />
             <div className="w-1 h-4 bg-[var(--navy)] mx-[1px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
