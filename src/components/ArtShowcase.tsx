// 8. SVG ART SHOWCASE (Poster Grid)
export const ArtShowcase = () => {
  const artworks = [
    { id: 1, title: 'The Monolith', bg: 'var(--red)', fill1: 'var(--navy)', fill2: 'var(--black)' },
    { id: 2, title: 'The Needle', bg: 'var(--yellow)', fill1: 'var(--red)', fill2: 'var(--orange)' },
    { id: 3, title: 'The Twin', bg: 'var(--navy)', fill1: 'var(--cream)', fill2: 'var(--yellow)' },
    { id: 4, title: 'The Block', bg: 'var(--cream)', fill1: 'var(--black)', fill2: 'var(--navy)' },
  ];

  return (
    <section className="w-full py-32 bg-[var(--orange)] px-6 md:px-20 border-b-8 border-[var(--navy)]">
      <div className="max-w-7xl mx-auto">
        <h2 className="display-text text-[var(--navy)] text-5xl md:text-7xl mb-16 border-b-8 border-[var(--navy)] inline-block pb-4">07. Variations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {artworks.map(art => (
            <div 
              key={art.id} 
              className="group relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-[var(--black)] translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-6 group-hover:translate-y-6" />
              <div 
                className="relative z-10 border-4 border-[var(--black)] aspect-[3/4] flex flex-col justify-between p-6 transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-2"
                style={{ backgroundColor: art.bg }}
              >
                <h3 className="display-text text-2xl uppercase mix-blend-difference text-white">{art.title}</h3>
                
                <div className="flex-grow flex items-center justify-center py-6">
                   <svg viewBox="0 0 100 200" className="h-full w-auto drop-shadow-xl">
                      {art.id === 1 && <rect x="20" y="0" width="60" height="200" fill={art.fill1} />}
                      {art.id === 2 && <polygon points="50,0 80,200 20,200" fill={art.fill1} />}
                      {art.id === 3 && <><rect x="10" y="50" width="30" height="150" fill={art.fill1} /><rect x="60" y="20" width="30" height="180" fill={art.fill2} /></>}
                      {art.id === 4 && <><rect x="0" y="100" width="100" height="100" fill={art.fill1} /><circle cx="50" cy="50" r="40" fill={art.fill2} /></>}
                   </svg>
                </div>

                <div className="text-right font-bold text-sm mix-blend-difference text-white">NO. 0{art.id}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
