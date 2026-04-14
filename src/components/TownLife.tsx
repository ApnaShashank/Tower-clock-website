'use client';

import { useState } from 'react';
import { Cloud } from './GlobalStyles';

// 6. MINI TOWN LIFE
export const TownLife = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const houses = [
    { type: 'tall', color: 'var(--red)' },
    { type: 'wide', color: 'var(--navy)' },
    { type: 'tall', color: 'var(--orange)' },
    { type: 'wide', color: 'var(--navy)' },
    { type: 'tall', color: 'var(--red)' },
  ];

  return (
    <section className="w-full py-32 bg-[var(--cream)] overflow-hidden relative border-t-8 border-b-8 border-[var(--black)]">
       <div className="text-center mb-16 relative z-10">
        <h2 className="display-text text-[var(--navy)] text-5xl md:text-6xl mb-2">05. Life Below</h2>
        <p className="text-[var(--red)] font-bold uppercase tracking-widest">Hover to interact</p>
      </div>

      <div className="relative w-full max-w-6xl mx-auto h-[400px] flex items-end justify-center px-4">
        {/* Sky Clouds */}
        <Cloud width="150" fill="var(--yellow)" style={{ top: '10%', animationDuration: '20s', opacity: 0.5 }} className="cloud-anim" />
        
        {/* Street Line */}
        <div className="absolute bottom-0 left-0 w-full h-8 bg-[var(--black)] z-20" />

        {/* Houses */}
        <div className="flex items-end gap-2 z-10">
          {houses.map((house, idx) => (
            <div 
              key={idx} 
              className="relative cursor-pointer transition-transform duration-300 hover:-translate-y-2"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {house.type === 'tall' ? (
                <svg width="100" height="250" viewBox="0 0 100 250">
                  <rect x="0" y="50" width="100" height="200" fill={house.color} />
                  <polygon points="0,50 100,50 50,0" fill="var(--black)" />
                  {/* Door */}
                  <rect x="35" y="200" width="30" height="50" fill={hoveredIdx === idx ? 'var(--yellow)' : 'var(--black)'} className="transition-colors duration-300" />
                  {/* Windows */}
                  {[80, 130].map(y => (
                    <rect key={y} x="30" y={y} width="40" height="30" fill={hoveredIdx === idx ? 'var(--yellow)' : 'var(--cream)'} className="transition-colors duration-300" />
                  ))}
                </svg>
              ) : (
                <svg width="150" height="150" viewBox="0 0 150 150">
                  <rect x="0" y="30" width="150" height="120" fill={house.color} />
                  <rect x="-10" y="20" width="170" height="10" fill="var(--black)" />
                  {/* Door */}
                  <rect x="60" y="100" width="30" height="50" fill={hoveredIdx === idx ? 'var(--yellow)' : 'var(--cream)'} className="transition-colors duration-300" />
                  {/* Windows */}
                  {[20, 100].map(x => (
                    <rect key={x} x={x} y="60" width="30" height="30" fill={hoveredIdx === idx ? 'var(--yellow)' : 'var(--cream)'} className="transition-colors duration-300" />
                  ))}
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Walking Silhouettes */}
        <div className="absolute bottom-[32px] w-full h-[30px] z-30 pointer-events-none">
           <svg width="100%" height="100%" className="car-anim" style={{ animationDuration: '25s' }}>
              <rect x="0" y="10" width="10" height="20" fill="var(--red)" />
              <circle cx="5" cy="5" r="5" fill="var(--red)" />
           </svg>
        </div>
      </div>
    </section>
  );
};
