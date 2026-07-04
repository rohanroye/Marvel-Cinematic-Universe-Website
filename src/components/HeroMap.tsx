import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mcuHeroes, Hero } from '../data/timelineData';
import { Shield, Sparkles, Network, UserCheck, Flame } from 'lucide-react';

export const HeroMap: React.FC = () => {
  const [selectedHero, setSelectedHero] = useState<Hero | null>(mcuHeroes[0]);
  const [hoveredHeroId, setHoveredHeroId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleHeroClick = (hero: Hero) => {
    setSelectedHero(hero);
  };

  const currentHero = hoveredHeroId 
    ? mcuHeroes.find(h => h.id === hoveredHeroId) 
    : selectedHero;

  // Render SVG lines between related heroes
  const renderConnections = () => {
    const activeHero = hoveredHeroId 
      ? mcuHeroes.find(h => h.id === hoveredHeroId) 
      : selectedHero;

    if (!activeHero) return null;

    return (
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 mix-blend-screen overflow-visible">
        <defs>
          <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0131E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {activeHero.connections.map(connId => {
          const connectedHero = mcuHeroes.find(h => h.id === connId);
          if (!connectedHero) return null;

          // Source and Target coordinates in a local percentage relative to the circle space
          // Map x, y from our relative coordinate data (e.g., x: -140 to 140, y: -180 to 220)
          const sourceX = `calc(50% + ${activeHero.coordinates.x}px)`;
          const sourceY = `calc(50% + ${activeHero.coordinates.y}px)`;
          const targetX = `calc(50% + ${connectedHero.coordinates.x}px)`;
          const targetY = `calc(50% + ${connectedHero.coordinates.y}px)`;

          return (
            <motion.line
              key={`${activeHero.id}-${connId}`}
              x1={sourceX}
              y1={sourceY}
              x2={targetX}
              y2={targetY}
              stroke="url(#glow-grad)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.5] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
              filter="url(#glow-filter)"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <section id="hero-universe-map" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      {/* Dynamic Grid Overlay to simulate holographic map */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.85))] z-10 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-20">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.4em]">Holographic Constellation</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            HERO GALAXY MAP
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Orbiting the core Avengers nexus, explore the bonds, power profiles, and chronological connections uniting the champions of Earth-616. Hover to trace relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Constellation Canvas - Span 7 Columns */}
          <div className="lg:col-span-7 flex items-center justify-center relative min-h-[500px] bg-neutral-900/10 border border-neutral-800/40 rounded-3xl p-4 overflow-visible" ref={containerRef}>
            
            {/* SVG connections drawer */}
            {renderConnections()}

            {/* Orbit rings for cosmic atmosphere */}
            <div className="absolute w-[180px] h-[180px] rounded-full border border-neutral-900 pointer-events-none" />
            <div className="absolute w-[340px] h-[340px] rounded-full border border-neutral-900/60 pointer-events-none border-dashed" />
            <div className="absolute w-[500px] h-[500px] rounded-full border border-neutral-900/30 pointer-events-none" />

            {/* Avengers symbol in center (Nexus point) */}
            <div className="absolute w-14 h-14 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)] z-20 pointer-events-none">
              <span className="text-neutral-500 font-black text-xl italic">A</span>
            </div>

            {/* Orbiting Hero Nodes */}
            <div className="relative w-full h-[450px] flex items-center justify-center">
              {mcuHeroes.map((hero) => {
                const isSelected = selectedHero?.id === hero.id;
                const isHovered = hoveredHeroId === hero.id;
                const isRelated = selectedHero?.connections.includes(hero.id);

                return (
                  <button
                    key={hero.id}
                    onClick={() => handleHeroClick(hero)}
                    onMouseEnter={() => setHoveredHeroId(hero.id)}
                    onMouseLeave={() => setHoveredHeroId(null)}
                    id={`hero-node-${hero.id}`}
                    className="absolute cursor-pointer flex flex-col items-center justify-center transition-all duration-300 focus:outline-none z-20"
                    style={{
                      transform: `translate(${hero.coordinates.x}px, ${hero.coordinates.y}px)`,
                    }}
                  >
                    {/* Node Circle */}
                    <div
                      className={`relative rounded-full flex items-center justify-center transition-all duration-300 ${
                        isSelected 
                          ? 'bg-red-600 shadow-[0_0_25px_#f0131e] border-white scale-110' 
                          : isHovered
                          ? 'bg-cyan-500 shadow-[0_0_20px_#22d3ee] border-cyan-300 scale-115'
                          : isRelated
                          ? 'bg-neutral-800 border-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                          : 'bg-neutral-950 border-neutral-800 hover:border-neutral-500'
                      }`}
                      style={{
                        width: `${hero.coordinates.size}px`,
                        height: `${hero.coordinates.size}px`,
                        borderWidth: isSelected || isHovered ? '2.5px' : '1.5px',
                      }}
                    >
                      {/* Inner character initial marker */}
                      <span className="text-[10px] font-mono font-bold uppercase select-none pointer-events-none">
                        {hero.name.substring(0, 2)}
                      </span>

                      {/* Small orbital status dot */}
                      <span
                        className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border border-neutral-950 ${
                          hero.status === 'Active' 
                            ? 'bg-green-500' 
                            : hero.status === 'Deceased'
                            ? 'bg-red-500'
                            : 'bg-amber-500'
                        }`}
                      />
                    </div>

                    {/* Miniature label appearing on hover or selection */}
                    <span
                      className={`mt-2 text-[10px] font-mono tracking-widest uppercase transition-all duration-300 ${
                        isSelected || isHovered 
                          ? 'opacity-100 text-white font-bold scale-105' 
                          : 'opacity-50 text-neutral-400'
                      }`}
                    >
                      {hero.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hero Bio Readout Terminal - Span 5 Columns */}
          <div className="lg:col-span-5 h-full flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {currentHero && (
                <motion.div
                  key={currentHero.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-neutral-900/70 border border-neutral-800 p-8 rounded-3xl backdrop-blur relative overflow-hidden"
                >
                  {/* Decorative status scanning line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px] animate-pulse"
                    style={{
                      backgroundColor: currentHero.status === 'Active' ? '#10b981' : currentHero.status === 'Deceased' ? '#ef4444' : '#f59e0b',
                    }}
                  />

                  {/* Classification header */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-red-500" />
                      Champion Profile
                    </span>
                    <span
                      className={`px-3 py-1 text-[10px] font-mono rounded uppercase tracking-wider font-bold ${
                        currentHero.status === 'Active'
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : currentHero.status === 'Deceased'
                          ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {currentHero.status}
                    </span>
                  </div>

                  {/* Character titles */}
                  <h3 className="text-4xl font-black uppercase tracking-wider text-white">
                    {currentHero.name}
                  </h3>
                  <p className="text-red-500 font-mono text-sm tracking-widest mt-1">
                    Identity: {currentHero.alterEgo}
                  </p>

                  <p className="text-neutral-300 mt-6 text-sm leading-relaxed">
                    {currentHero.description}
                  </p>

                  {/* Powers list */}
                  <div className="mt-6 pt-4 border-t border-neutral-800">
                    <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-500" />
                      Abilities / Power Grid
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentHero.powers.map((power) => (
                        <span
                          key={power}
                          className="bg-white/5 border border-white/10 px-3 py-1 rounded text-xs text-neutral-300"
                        >
                          {power}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dossier info */}
                  <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-neutral-800 text-xs">
                    <div>
                      <span className="text-neutral-500 font-mono block uppercase">First Appearance</span>
                      <span className="text-neutral-200 font-medium">{currentHero.firstAppearance}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-mono block uppercase">Cast Actor</span>
                      <span className="text-neutral-200 font-medium">{currentHero.actor}</span>
                    </div>
                  </div>

                  {/* Interactive hint */}
                  <div className="mt-8 flex items-center gap-2 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    <Network className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                    Bonds shown: {currentHero.connections.length} champions
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
