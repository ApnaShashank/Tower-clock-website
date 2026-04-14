'use client';

'use client';

interface Particle {
  id: number;
  width: string;
  height: string;
  top: string;
  left: string;
  animation: string;
}

const particles: Particle[] = Array.from({ length: 15 }, (_, i) => {
  const seed = i + 1;

  return {
    id: i,
    width: `${2 + ((seed * 37) % 100) / 10}px`,
    height: `${2 + ((seed * 53) % 100) / 10}px`,
    top: `${(seed * 29) % 100}%`,
    left: `${(seed * 71) % 100}%`,
    animation: `float ${3 + ((seed * 17) % 50) / 10}s ease-in-out infinite ${((seed * 13) % 50) / 10}s`,
  };
});

// 10. FINAL EXPERIENCE / CTA
export const FinalExperience = () => {
  return (
    <section className="relative w-full h-screen bg-[var(--navy)] flex flex-col items-center justify-center overflow-hidden">
      {/* Huge fading tower silhouette in background */}
      <div className="absolute bottom-0 w-full flex justify-center opacity-20 pointer-events-none">
        <svg viewBox="0 0 400 800" className="h-[90vh] w-auto">
          <polygon points="0,800 400,800 250,100 150,100" fill="var(--black)" />
          <polygon points="150,100 250,100 200,0" fill="var(--black)" />
        </svg>
      </div>

      {/* Floating abstract geometric shapes (debris/dust/stars) */}
      {particles.map((particle) => (
        <div 
          key={particle.id}
          className="absolute bg-[var(--yellow)] opacity-50"
          style={{
            width: particle.width,
            height: particle.height,
            top: particle.top,
            left: particle.left,
            animation: particle.animation
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-3xl px-6">
        <h2 className="display-text text-[var(--cream)] text-6xl md:text-9xl mb-8 leading-none" style={{ textShadow: '8px 8px 0px var(--black)' }}>
          Every Second<br/>Builds A Story.
        </h2>
        <p className="text-[var(--orange)] text-xl md:text-2xl font-bold uppercase tracking-widest mb-12 bg-[var(--black)] inline-block px-6 py-3">
          The Tower Remains.
        </p>
        
        <div>
          <button 
            onClick={() => typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-[var(--navy)] uppercase tracking-widest bg-[var(--yellow)] border-4 border-[var(--black)] transition-transform hover:-translate-y-1 hover:-translate-x-1 poster-shadow"
          >
            Return to Start
            <span className="absolute inset-0 border-4 border-[var(--black)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 translate-y-2 pointer-events-none" />
          </button>
        </div>
      </div>
    </section>
  );
};
