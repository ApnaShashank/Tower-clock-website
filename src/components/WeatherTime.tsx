'use client';

import { useState, useEffect, useRef } from 'react';

// 7. WEATHER & TIME EFFECT (Scroll Timeline)
export const WeatherTime = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const { top, height } = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // Calculate progress from 0 to 1 when container is in view
        const progress = Math.max(0, Math.min(1, (windowHeight - top) / (height)));
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine State
  let phase = 'DAY';
  let bgColor = 'var(--cream)';
  let towerLeft = 'var(--orange)';
  let towerRight = 'var(--red)';
  let sunPos = 20; // top %
  let sunColor = 'var(--yellow)';

  if (scrollProgress > 0.4 && scrollProgress <= 0.7) {
    phase = 'SUNSET';
    bgColor = 'var(--red)';
    towerLeft = 'var(--yellow)';
    towerRight = 'var(--navy)';
    sunPos = 60;
    sunColor = 'var(--orange)';
  } else if (scrollProgress > 0.7) {
    phase = 'NIGHT';
    bgColor = 'var(--navy)';
    towerLeft = '#121220'; // Darker navy
    towerRight = 'var(--black)';
    sunPos = 20;
    sunColor = 'var(--cream)'; // Moon
  }

  return (
    <section ref={containerRef} className="w-full h-[300vh] relative bg-[var(--black)]">
      {/* Sticky Container */}
      <div 
        className="sticky top-0 w-full h-screen overflow-hidden transition-colors duration-1000 ease-in-out"
        style={{ backgroundColor: bgColor }}
      >
        <div className="absolute top-10 left-10 z-20">
          <h2 className="display-text text-[var(--black)] text-5xl md:text-7xl bg-[var(--cream)] inline-block px-4 py-2 mb-2">06. The Cycle</h2>
          <p className="text-3xl font-bold uppercase tracking-widest mix-blend-difference text-white">{phase}</p>
        </div>

        {/* Sun / Moon */}
        <div 
          className="absolute right-[20%] w-32 h-32 rounded-full transition-all duration-1000 ease-in-out"
          style={{ top: `${sunPos}%`, backgroundColor: sunColor }}
        />

        {/* Silhouette Ground */}
        <div className="absolute bottom-0 w-full h-[20vh] bg-[var(--black)] z-10" />

        {/* Center Tower */}
        <div className="absolute bottom-[20vh] left-1/2 -translate-x-1/2 w-full max-w-[300px] h-[60vh] z-10">
          <svg viewBox="0 0 100 300" className="w-full h-full">
            <polygon points="30,300 50,300 50,50 30,50" fill={towerLeft} className="transition-colors duration-1000" />
            <polygon points="50,300 70,300 70,50 50,50" fill={towerRight} className="transition-colors duration-1000" />
            
            {/* Tower Top */}
            <polygon points="20,50 50,0 50,50" fill={towerLeft} className="transition-colors duration-1000" />
            <polygon points="50,0 80,50 50,50" fill={towerRight} className="transition-colors duration-1000" />

            {/* Glowing Clock at night */}
            <circle cx="50" cy="100" r="15" fill={phase === 'NIGHT' ? 'var(--yellow)' : 'var(--black)'} className="transition-colors duration-1000" />
            <circle cx="50" cy="100" r="12" fill={phase === 'NIGHT' ? 'var(--cream)' : 'var(--cream)'} />
            <rect x="49" y="90" width="2" height="10" fill="var(--black)" />
            <rect x="50" y="99" width="8" height="2" fill="var(--black)" />
          </svg>
        </div>
      </div>
    </section>
  );
};
