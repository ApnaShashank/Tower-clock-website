'use client';

import { CSSProperties, useState, useEffect } from 'react';

// --- CSS Variables & Global Styles ---
// We inject global styles for strict color palettes, grain overlay, and typography
export const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Space+Grotesk:wght@400;700&display=swap');

    :root {
      --red: #C4452D;
      --orange: #D96C3A;
      --navy: #1A1A2E;
      --black: #0D0D0D;
      --cream: #F2E9E4;
      --yellow: #F2A900;
      
      --font-display: 'Oswald', sans-serif;
      --font-body: 'Space Grotesk', sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--cream);
      color: var(--navy);
      font-family: var(--font-body);
      overflow-x: hidden;
      cursor: crosshair;
    }

    h1, h2, h3, h4, .display-text {
      font-family: var(--font-display);
      text-transform: uppercase;
      line-height: 1.1;
    }

    /* Hard, sharp block shadows */
    .poster-shadow {
      box-shadow: 12px 12px 0px var(--navy);
    }
    .poster-shadow-light {
      box-shadow: 12px 12px 0px var(--cream);
    }

    /* Grain Overlay - Cinematic vintage feel */
    .grain-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.08;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    }

    /* Utility animations */
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    
    @keyframes cloudMove {
      from { transform: translateX(100vw); }
      to { transform: translateX(-200px); }
    }

    @keyframes drive {
      from { transform: translateX(-50px); }
      to { transform: translateX(100vw); }
    }

    @keyframes driveReverse {
      from { transform: translateX(100vw); }
      to { transform: translateX(-50px); }
    }

    @keyframes birdFlap {
      0%, 100% { d: path('M0,10 Q5,0 10,10 Q15,0 20,10 Q10,15 0,10 Z'); }
      50% { d: path('M0,0 Q5,10 10,0 Q15,10 20,0 Q10,5 0,0 Z'); }
    }

    .cloud-anim { animation: cloudMove linear infinite; }
    .car-anim { animation: drive linear infinite; }
    .car-anim-rev { animation: driveReverse linear infinite; }

    /* Custom Selection */
    ::selection { background: var(--orange); color: var(--cream); }
    
    /* Hide scrollbar for cleaner look */
    ::-webkit-scrollbar { width: 0px; }
  `}</style>
);

// --- Reusable SVG Components ---

interface RealTimeClockProps {
  cx: number;
  cy: number;
  r: number;
  colorPrimary: string;
  colorSecondary: string;
}

export const RealTimeClock = ({ cx, cy, r, colorPrimary, colorSecondary }: RealTimeClockProps) => {
  const [time, setTime] = useState(() => new Date(0));

  useEffect(() => {
    const frame = requestAnimationFrame(() => setTime(new Date()));
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, []);

  const hrs = time.getHours();
  const mins = time.getMinutes();
  const secs = time.getSeconds();

  const hrAngle = (hrs % 12) * 30 + mins * 0.5;
  const minAngle = mins * 6;
  const secAngle = secs * 6;

  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={colorPrimary} />
      <circle cx={cx} cy={cy} r={r * 0.85} fill={colorSecondary} />
      {/* Hour markers */}
      {[...Array(12)].map((_, i) => (
        <rect
          key={i}
          x={cx - 1} y={cy - r * 0.75} width="2" height={r * 0.15}
          fill={colorPrimary}
          transform={`rotate(${i * 30} ${cx} ${cy})`}
        />
      ))}
      {/* Hands */}
      <rect x={cx - r*0.06} y={cy - r*0.4} width={r*0.12} height={r*0.5} fill={colorPrimary} transform={`rotate(${hrAngle} ${cx} ${cy})`} />
      <rect x={cx - r*0.04} y={cy - r*0.6} width={r*0.08} height={r*0.7} fill={colorPrimary} transform={`rotate(${minAngle} ${cx} ${cy})`} />
      <rect x={cx - r*0.02} y={cy - r*0.7} width={r*0.04} height={r*0.85} fill="var(--red)" transform={`rotate(${secAngle} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r={r * 0.08} fill="var(--red)" />
    </g>
  );
};

interface CloudProps {
  width: string;
  fill: string;
  style?: CSSProperties;
  className?: string;
}

export const Cloud = ({ width, fill, style, className = '' }: CloudProps) => (
  <svg width={width} viewBox="0 0 100 40" style={style} className={`absolute pointer-events-none ${className}`}>
    <rect x="20" y="10" width="60" height="30" fill={fill} />
    <rect x="40" y="0" width="30" height="30" fill={fill} />
    <rect x="0" y="20" width="100" height="20" fill={fill} />
  </svg>
);

interface BirdProps {
  x: string;
  y: string;
  delay: string;
}

export const Bird = ({ x, y, delay }: BirdProps) => (
  <svg x={x} y={y} width="20" height="20" viewBox="0 0 20 20" style={{ animation: `float 3s ease-in-out infinite ${delay}s` }}>
    <path className="bird-path" fill="var(--black)">
      <animate attributeName="d" 
        values="M0,10 Q5,0 10,10 Q15,0 20,10 Q10,15 0,10 Z; M0,5 Q5,15 10,5 Q15,15 20,5 Q10,10 0,5 Z; M0,10 Q5,0 10,10 Q15,0 20,10 Q10,15 0,10 Z" 
        dur="0.8s" repeatCount="indefinite" />
    </path>
  </svg>
);
