'use client';

import { useState, useRef } from 'react';

// 5. LIGHT & SHADOW (Lighthouse Effect)
export const LightShadow = () => {
  const [mouse, setMouse] = useState({ x: 400, y: 300 });
  const svgRef = useRef<SVGSVGElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  // Origin of light is roughly top middle of the SVG
  const lightOrigin = { x: 400, y: 150 }; 
  const angle = Math.atan2(mouse.y - lightOrigin.y, mouse.x - lightOrigin.x) * (180 / Math.PI);

  return (
    <section className="relative w-full h-screen bg-[var(--black)] overflow-hidden cursor-none" onMouseMove={handleMouseMove}>
      <div className="absolute inset-0 pt-20 px-10 z-20 pointer-events-none">
        <h2 className="display-text text-[var(--cream)] text-5xl md:text-7xl mb-4 text-shadow-lg">04. The Beacon</h2>
        <div className="w-24 h-4 bg-[var(--yellow)]"></div>
      </div>

      <svg ref={svgRef} viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full relative z-10">
        
        {/* Background dark elements */}
        <rect x="0" y="500" width="800" height="100" fill="var(--navy)" />
        <path d="M100,500 L200,400 L300,500 Z" fill="#0a0a14" />
        <path d="M600,500 L700,350 L850,500 Z" fill="#0a0a14" />

        {/* The Lighthouse Tower */}
        <polygon points="350,500 450,500 420,150 380,150" fill="var(--navy)" />
        <polygon points="400,500 450,500 420,150 400,150" fill="#0a0a14" />
        {/* Dome */}
        <circle cx="400" cy="150" r="30" fill="var(--red)" />
        <circle cx="400" cy="150" r="15" fill="var(--yellow)" />

        {/* The Light Beam */}
        <g transform={`rotate(${angle - 90} ${lightOrigin.x} ${lightOrigin.y})`}>
          <polygon 
            points="390,150 410,150 600,1200 -200,1200" 
            fill="var(--yellow)" 
            opacity="0.15" 
            style={{ mixBlendMode: 'screen' }}
          />
          {/* Core bright beam */}
          <polygon 
            points="395,150 405,150 450,1200 350,1200" 
            fill="var(--yellow)" 
            opacity="0.3" 
            style={{ mixBlendMode: 'screen' }}
          />
        </g>
      </svg>

      {/* Custom Cursor matching the beam */}
      <div 
        className="absolute w-8 h-8 border-2 border-[var(--yellow)] rounded-full pointer-events-none z-30 mix-blend-difference"
        style={{ left: mouse.x - 16, top: mouse.y - 16 }}
      >
        <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-[var(--yellow)] rounded-full -translate-x-1/2 -translate-y-1/2" />
      </div>
    </section>
  );
};
