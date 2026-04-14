'use client';

// 3. TOWER HISTORY (Timeline)
export const TowerHistory = () => {
  const historyData = [
    { year: '1500', title: 'The Wooden Spire', desc: 'First built entirely of dark timber. Burned twice.', shape: 'wood' },
    { year: '1750', title: 'The Iron Core', desc: 'Rebuilt with heavy iron scaffolding. A symbol of industrial strength.', shape: 'iron' },
    { year: '1920', title: 'The Geometric Era', desc: 'Art Deco influence. Sharp edges, flat concrete faces.', shape: 'deco' },
  ];

  return (
    <section className="w-full bg-[var(--navy)] text-[var(--cream)] py-24 px-6 md:px-20 relative">
      <h2 className="display-text text-[var(--yellow)] text-5xl md:text-7xl text-center mb-20">02. Evolution</h2>
      
      <div className="max-w-5xl mx-auto relative">
        {/* Timeline Line */}
        <div className="absolute left-[50%] top-0 bottom-0 w-2 bg-[var(--orange)] -translate-x-1/2 hidden md:block" />

        {historyData.map((item, idx) => (
          <div key={idx} className={`flex flex-col md:flex-row items-center justify-between mb-32 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
            
            <div className="w-full md:w-[40%] text-center md:text-left z-10 mb-10 md:mb-0">
              <h3 className="display-text text-4xl text-[var(--red)] mb-2">{item.year}</h3>
              <h4 className="text-2xl font-bold mb-4 uppercase">{item.title}</h4>
              <p className="text-lg opacity-80">{item.desc}</p>
            </div>

            {/* Central Node */}
            <div className="w-8 h-8 bg-[var(--yellow)] border-4 border-[var(--navy)] rounded-none z-10 hidden md:block" />

            {/* Tower Graphic */}
            <div className="w-full md:w-[40%] flex justify-center group">
              <svg viewBox="0 0 200 300" className="w-48 h-auto group-hover:-rotate-3 group-hover:scale-105 transition-transform duration-500 origin-bottom">
                <rect x="0" y="280" width="200" height="20" fill="var(--black)" />
                {item.shape === 'wood' && (
                  <>
                    <polygon points="50,280 150,280 100,50" fill="var(--orange)" />
                    <polygon points="100,280 150,280 100,50" fill="var(--red)" />
                    <rect x="90" y="100" width="20" height="100" fill="var(--black)" />
                  </>
                )}
                {item.shape === 'iron' && (
                  <>
                    <rect x="60" y="100" width="80" height="180" fill="var(--cream)" />
                    <rect x="100" y="100" width="40" height="180" fill="#D5Cbc6" />
                    {/* Cross beams */}
                    {[120, 160, 200, 240].map(y => <rect key={y} x="50" y={y} width="100" height="8" fill="var(--black)" />)}
                    <polygon points="50,100 150,100 100,20" fill="var(--black)" />
                  </>
                )}
                {item.shape === 'deco' && (
                  <>
                    <polygon points="40,280 160,280 140,150 60,150" fill="var(--yellow)" />
                    <polygon points="100,280 160,280 140,150 100,150" fill="var(--orange)" />
                    <rect x="80" y="50" width="40" height="100" fill="var(--yellow)" />
                    <rect x="100" y="50" width="20" height="100" fill="var(--orange)" />
                    <circle cx="100" cy="80" r="15" fill="var(--navy)" />
                  </>
                )}
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
