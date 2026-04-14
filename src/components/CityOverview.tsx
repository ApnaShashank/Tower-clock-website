'use client';

import { useState, useEffect } from 'react';

interface BuildingProps {
  x: number;
  width: number;
  height: number;
  fill: string;
  shadowFill: string;
}

const Building = ({ x, width, height, fill, shadowFill }: BuildingProps) => (
  <g transform={`translate(${x}, ${500 - height})`}>
    <rect x="0" y="0" width={width} height={height} fill={fill} />
    <rect x={width / 2} y="0" width={width / 2} height={height} fill={shadowFill} />
    <rect x="-5" y="-10" width={width + 10} height="10" fill="var(--black)" />
  </g>
);

// 2. OLD CITY OVERVIEW
export const CityOverview = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative w-full h-[120vh] bg-[var(--cream)] overflow-hidden">
      <div className="absolute inset-0 pt-20 px-10 z-10">
        <h2 className="display-text text-[var(--red)] text-5xl md:text-7xl mb-4">01. The Old City</h2>
        <div className="w-24 h-4 bg-[var(--navy)]"></div>
      </div>

      {/* Parallax Layers */}
      <div className="absolute bottom-0 w-full h-[500px]">
        {/* Background Layer (Slow) */}
        <div className="absolute bottom-0 w-full h-full" style={{ transform: `translateX(${scrollY * -0.1}px)` }}>
          <svg width="200%" height="100%" viewBox="0 0 2000 500" preserveAspectRatio="none">
            <Building x={100} width={150} height={400} fill="#E1D7D2" shadowFill="#C9BDB7" />
            <Building x={400} width={120} height={350} fill="#E1D7D2" shadowFill="#C9BDB7" />
            <Building x={800} width={200} height={450} fill="#E1D7D2" shadowFill="#C9BDB7" />
            <Building x={1300} width={140} height={380} fill="#E1D7D2" shadowFill="#C9BDB7" />
          </svg>
        </div>

        {/* Midground Layer (Medium) */}
        <div className="absolute bottom-0 w-full h-full" style={{ transform: `translateX(${scrollY * -0.25}px)` }}>
          <svg width="200%" height="100%" viewBox="0 0 2000 500" preserveAspectRatio="none">
            <Building x={50} width={100} height={250} fill="var(--orange)" shadowFill="var(--red)" />
            <Building x={250} width={180} height={300} fill="var(--orange)" shadowFill="var(--red)" />
            <Building x={600} width={150} height={200} fill="var(--orange)" shadowFill="var(--red)" />
            <Building x={1000} width={120} height={280} fill="var(--orange)" shadowFill="var(--red)" />
            <Building x={1500} width={160} height={260} fill="var(--orange)" shadowFill="var(--red)" />
          </svg>
        </div>

        {/* Foreground Layer (Fast + Interactive) */}
        <div className="absolute bottom-0 w-full h-full" style={{ transform: `translateX(${scrollY * -0.5}px)` }}>
          <svg width="250%" height="100%" viewBox="0 0 2500 500" preserveAspectRatio="none">
            <rect x="0" y="450" width="2500" height="50" fill="var(--black)" /> {/* Road */}
            
            {/* Interactive Foreground Houses */}
            {[0, 300, 600, 900, 1200, 1600, 2000].map((x, i) => (
              <g key={i} transform={`translate(${x}, 300)`} className="group cursor-pointer">
                <rect x="0" y="0" width="200" height="150" fill="var(--navy)" />
                <polygon points="-20,0 100,-80 220,0" fill="var(--black)" />
                {/* Windows that light up on hover */}
                {[...Array(4)].map((_, w) => (
                  <rect 
                    key={w} 
                    x={30 + (w%2)*80} y={30 + Math.floor(w/2)*60} 
                    width="40" height="40" 
                    className="fill-[var(--black)] group-hover:fill-[var(--yellow)] transition-colors duration-300"
                  />
                ))}
              </g>
            ))}
          </svg>
        </div>

        {/* Moving Cars */}
        <div className="absolute bottom-[10px] w-full h-[40px] pointer-events-none">
          <svg width="100%" height="100%" className="car-anim" style={{ animationDuration: '15s' }}>
            <rect x="0" y="10" width="60" height="20" fill="var(--red)" />
            <rect x="40" y="0" width="30" height="15" fill="var(--red)" />
            <circle cx="15" cy="30" r="8" fill="var(--yellow)" />
            <circle cx="55" cy="30" r="8" fill="var(--yellow)" />
          </svg>
        </div>
        <div className="absolute bottom-[30px] w-full h-[40px] pointer-events-none">
          <svg width="100%" height="100%" className="car-anim-rev" style={{ animationDuration: '20s', animationDelay: '-5s' }}>
            <rect x="0" y="10" width="70" height="25" fill="var(--cream)" />
            <rect x="10" y="0" width="40" height="15" fill="var(--cream)" />
            <circle cx="15" cy="35" r="8" fill="var(--black)" />
            <circle cx="55" cy="35" r="8" fill="var(--black)" />
          </svg>
        </div>
      </div>
    </section>
  );
};
