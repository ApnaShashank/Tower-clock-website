'use client';

import { useState } from 'react';
import { Cloud, Bird, RealTimeClock } from './GlobalStyles';

// 1. HERO SECTION
export const HeroSection = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 15;
    const y = (e.clientY / window.innerHeight - 0.5) * -15;
    setMousePos({ x, y });
  };

  return (
    <section 
      className="relative w-full h-screen overflow-hidden bg-[var(--navy)] flex items-center justify-center"
      onMouseMove={handleMouseMove}
    >
      {/* Background Elements */}
      <div className="absolute top-[10%] right-[15%] w-64 h-64 bg-[var(--yellow)] rounded-full" />
      
      {/* Clouds */}
      <Cloud width="300" fill="var(--orange)" style={{ top: '20%', animationDuration: '40s', opacity: 0.8 }} className="cloud-anim" />
      <Cloud width="200" fill="var(--red)" style={{ top: '40%', animationDuration: '25s', animationDelay: '-10s' }} className="cloud-anim" />
      <Cloud width="400" fill="var(--black)" style={{ top: '60%', animationDuration: '35s', animationDelay: '-20s', opacity: 0.5 }} className="cloud-anim" />

      {/* Birds */}
      <div className="absolute top-[30%] left-[20%]">
        <Bird x="0" y="0" delay="0" />
        <Bird x="30" y="-20" delay="0.2" />
        <Bird x="15" y="20" delay="0.4" />
      </div>

      {/* Main Tower (3D Tilt effect) */}
      <div 
        className="relative z-10 w-full max-w-[500px] h-full flex justify-center items-end"
        style={{ transform: `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`, transition: 'transform 0.1s ease-out' }}
      >
        <svg viewBox="0 0 200 600" className="h-[85vh] drop-shadow-2xl overflow-visible">
          {/* Base Split */}
          <polygon points="50,600 100,600 100,100 50,100" fill="var(--orange)" />
          <polygon points="100,600 150,600 150,100 100,100" fill="var(--red)" />
          
          {/* Ribs / details */}
          <rect x="40" y="400" width="120" height="20" fill="var(--black)" />
          <rect x="45" y="200" width="110" height="15" fill="var(--black)" />

          {/* Top Dome */}
          <polygon points="40,100 100,20 160,100" fill="var(--black)" />
          <polygon points="100,20 160,100 100,100" fill="var(--navy)" opacity="0.5" />
          <polygon points="95,0 105,0 105,20 95,20" fill="var(--yellow)" />

          {/* Clock Box */}
          <rect x="60" y="150" width="80" height="80" fill="var(--cream)" />
          <rect x="100" y="150" width="40" height="80" fill="#D5Cbc6" /> {/* Shadow side cream */}
          
          <RealTimeClock cx={100} cy={190} r={35} colorPrimary="var(--navy)" colorSecondary="var(--cream)" />
        </svg>
      </div>

      {/* Typography Overlay */}
      <div className="absolute left-[5%] top-[40%] max-w-lg pointer-events-none z-20">
        <h1 className="display-text text-[var(--cream)] text-6xl md:text-8xl tracking-tighter mb-4" style={{ textShadow: '6px 6px 0px var(--black)' }}>
          Time Never<br/>Stops.
        </h1>
        <p className="text-[var(--orange)] text-xl md:text-2xl font-bold bg-[var(--black)] inline-block px-4 py-2 uppercase">
          Stories Never Fade
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-[var(--cream)] uppercase text-sm tracking-widest mb-2 font-bold">Scroll to Explore</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="3" strokeLinecap="square">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
};
