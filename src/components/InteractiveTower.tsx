'use client';

import { useState } from 'react';

// 4. INTERACTIVE TOWER (Draggable Rotation)
export const InteractiveTower = () => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const diff = currentX - startX;
    setRotation(prev => prev + diff * 0.5);
    setStartX(currentX);
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <section 
      className="w-full h-screen bg-[var(--yellow)] flex flex-col items-center justify-center relative overflow-hidden select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <div className="absolute top-10 w-full text-center pointer-events-none">
        <h2 className="display-text text-[var(--navy)] text-5xl md:text-7xl mb-2">03. The Core</h2>
        <p className="text-[var(--black)] font-bold tracking-widest uppercase">Drag to Rotate</p>
      </div>

      <div 
        className="w-full max-w-lg h-[70vh] flex justify-center items-center"
        style={{ transform: `perspective(1200px) rotateY(${rotation}deg)`, transformStyle: 'preserve-3d', transition: isDragging ? 'none' : 'transform 0.5s ease-out' }}
      >
        <svg viewBox="-100 -50 400 700" className="h-full overflow-visible">
          {/* Base Platform */}
          <polygon points="-50,600 250,600 150,550 50,550" fill="var(--orange)" />
          
          {/* Central Pillar 3D Box */}
          <g transform="translate(50, 100)">
            {/* Front Face */}
            <polygon points="0,450 100,450 100,0 0,0" fill="var(--navy)" />
            {/* Right Face (Simulated 3D) */}
            <polygon points="100,450 150,420 150,-30 100,0" fill="var(--black)" />
            
            {/* Details on Front */}
            <rect x="20" y="50" width="60" height="350" fill="var(--cream)" opacity="0.1" />
            <line x1="0" y1="100" x2="100" y2="100" stroke="var(--cream)" strokeWidth="4" />
            <line x1="0" y1="300" x2="100" y2="300" stroke="var(--cream)" strokeWidth="4" />
            
            {/* Clock Face on Front */}
            <circle cx="50" cy="200" r="30" fill="var(--red)" />
            <circle cx="50" cy="200" r="25" fill="var(--cream)" />
            {/* Static Hands for aesthetic */}
            <path d="M50,200 L50,185 M50,200 L65,200" stroke="var(--navy)" strokeWidth="4" strokeLinecap="square" />
            
            {/* Roof Top */}
            <polygon points="-20,0 120,0 50,-80" fill="var(--red)" />
            <polygon points="120,0 170,-30 100,-110 50,-80" fill="var(--orange)" />
          </g>
        </svg>
      </div>
      
      {/* Tooltips triggered by rotation angle (Mocking hover on 3D) */}
      <div className="absolute bottom-20 bg-[var(--black)] text-[var(--cream)] p-4 poster-shadow-light w-80 text-center pointer-events-none">
        <h4 className="text-xl uppercase font-bold mb-2 text-[var(--yellow)]">
          {Math.abs(rotation % 360) < 90 || Math.abs(rotation % 360) > 270 ? 'Front Facade' : 'Inner Mechanism'}
        </h4>
        <p className="text-sm">
          {Math.abs(rotation % 360) < 90 || Math.abs(rotation % 360) > 270 
            ? 'The primary clock face looks out over the old city square.' 
            : 'Heavy iron gears maintain the relentless push of time, shielded from the elements.'}
        </p>
      </div>
    </section>
  );
};
