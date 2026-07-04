import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CircleDot, Milestone, Sparkles, User, Shield } from 'lucide-react';

interface HeroReveal {
  name: string;
  year: number;
  role: string;
  quote: string;
  imgPlaceholder: string;
}

const earlyHeroes: HeroReveal[] = [
  {
    name: 'Iron Man',
    year: 2008,
    role: 'The Catalyst',
    quote: 'I am Iron Man.',
    imgPlaceholder: 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] bg-gradient-to-br from-red-950 to-neutral-900',
  },
  {
    name: 'Captain America',
    year: 2011,
    role: 'The Sentinel',
    quote: 'I can do this all day.',
    imgPlaceholder: 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] bg-gradient-to-br from-blue-950 to-neutral-900',
  },
  {
    name: 'Thor',
    year: 2011,
    role: 'The God of Thunder',
    quote: 'Mjolnir is not a toy.',
    imgPlaceholder: 'border-sky-500 shadow-[0_0_20px_rgba(56,189,248,0.3)] bg-gradient-to-br from-sky-950 to-neutral-900',
  },
];

export const TheBeginning: React.FC = () => {
  const [reactorPower, setReactorPower] = useState<number>(30);
  const [activePart, setActivePart] = useState<string | null>(null);
  const [revealedHero, setRevealedHero] = useState<HeroReveal | null>(null);

  // Suit components assembly
  const suitParts = [
    { id: 'helmet', name: 'Mark III Tactical Helmet', status: 'Assembled', spec: 'Heads-up Holographic Display & HUD' },
    { id: 'chest', name: 'Arc Reactor Gold-Titanium Chestpiece', status: 'Online', spec: 'Powering Repulsors & Core Lifeforce' },
    { id: 'gauntlets', name: 'Vibranium-Alloy Repulsor Gauntlets', status: 'Calibrated', spec: 'Smart Targeting Smart Missiles' },
    { id: 'thrusters', name: 'Supersonic Boot Jet Thrusters', status: 'Ready', spec: 'Mach 2 Flight Stabilizers' },
  ];

  return (
    <section id="the-beginning-phase" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-red-500 uppercase tracking-[0.4em]">Section One</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            THE BIRTH OF THE HEROES
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Where legend began. Perfect the Stark Arc Reactor to ignite the Avengers Initiative and witness the assembly of Phase One champions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Interactive Arc Reactor & Suit Module */}
          <div className="bg-neutral-900/50 border border-neutral-800/80 p-8 rounded-3xl backdrop-blur relative overflow-hidden flex flex-col items-center">
            
            <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] text-neutral-500 uppercase">
              <CircleDot className="w-3 h-3 text-cyan-400 animate-pulse" />
              S.H.I.E.L.D. Holo-Console // STARK-01
            </div>

            {/* Glowing Holographic Arc Reactor */}
            <div className="relative w-64 h-64 flex items-center justify-center mt-6">
              {/* Outer rotating halo */}
              <div
                className="absolute w-56 h-56 rounded-full border border-cyan-500/20 border-dashed animate-spin-slow"
                style={{ animationDuration: '20s' }}
              />
              
              {/* Core glow */}
              <div
                className="absolute w-36 h-36 rounded-full blur-[40px] opacity-60 transition-all duration-500"
                style={{
                  backgroundColor: `rgba(34, 211, 238, ${reactorPower / 100})`,
                  transform: `scale(${1 + reactorPower / 200})`,
                }}
              />

              {/* Glowing ring */}
              <div
                className="absolute w-44 h-44 rounded-full border-4 flex items-center justify-center shadow-lg transition-all duration-300"
                style={{
                  borderColor: `rgba(34, 211, 238, ${0.2 + reactorPower / 150})`,
                  boxShadow: `0 0 ${reactorPower / 2}px rgba(34, 211, 238, 0.4)`,
                }}
              >
                {/* Micro-triangles rotating */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-4 bg-cyan-400/80 rounded-sm"
                    style={{
                      transform: `rotate(${i * 30}deg) translateY(-80px)`,
                    }}
                  />
                ))}
              </div>

              {/* Center glass core */}
              <button
                onClick={() => setReactorPower(prev => (prev >= 100 ? 30 : prev + 15))}
                id="arc-reactor-core-click"
                className="relative z-20 w-24 h-24 rounded-full bg-neutral-950 border-4 border-cyan-300 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)] cursor-pointer group hover:scale-105 active:scale-95 transition-all duration-150 focus:outline-none"
              >
                <span className="text-[10px] font-mono text-cyan-300 block uppercase font-bold tracking-widest group-hover:animate-pulse">
                  POWER
                </span>
                <span className="text-white font-extrabold font-mono text-lg">{reactorPower}%</span>
              </button>
            </div>

            {/* Particle slide controls */}
            <div className="w-full mt-8 space-y-2">
              <div className="flex justify-between text-xs font-mono text-neutral-400">
                <span>Reactor Core Frequency</span>
                <span className="text-cyan-400 font-bold">{reactorPower * 12} Hz</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={reactorPower}
                onChange={(e) => setReactorPower(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
              />
            </div>

            {/* Suit Blueprint Checklist */}
            <div className="w-full mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {suitParts.map(part => (
                <button
                  key={part.id}
                  onClick={() => setActivePart(part.id)}
                  id={`suit-part-${part.id}`}
                  className={`p-4 rounded-xl border text-left transition-all duration-300 focus:outline-none ${
                    activePart === part.id
                      ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                      : 'bg-neutral-900 border-neutral-800/80 hover:border-neutral-700'
                  }`}
                >
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                    {part.status}
                  </span>
                  <span className="text-sm font-bold text-white block mt-1">{part.name}</span>
                  <span className="text-[11px] text-neutral-400 block mt-1 line-clamp-1">{part.spec}</span>
                </button>
              ))}
            </div>

            <AnimatePresence>
              {activePart && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="w-full mt-4 p-4 rounded-xl bg-cyan-400/5 border border-cyan-500/20 text-xs text-neutral-300 font-mono"
                >
                  <strong className="text-cyan-400 uppercase">Diagnostics:</strong> {
                    suitParts.find(p => p.id === activePart)?.spec
                  } — Calibrated using Vibranium molecular weaves. Repulsor response nominal.
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right: Early Heroes Cinematic Cards */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="border-l-2 border-red-600 pl-6 space-y-2">
              <span className="font-mono text-xs text-red-500 uppercase tracking-widest">Phase One Chronology</span>
              <h3 className="text-3xl font-bold uppercase tracking-wider">Witness the Assembly</h3>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                Before they became the core six, they were soldiers, banished gods, and prisoners of destiny. Select a champion to unlock their profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {earlyHeroes.map(hero => (
                <button
                  key={hero.name}
                  onClick={() => setRevealedHero(hero)}
                  id={`hero-card-${hero.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`p-6 rounded-2xl border text-center transition-all duration-300 focus:outline-none flex flex-col justify-between h-44 ${hero.imgPlaceholder} hover:scale-105`}
                >
                  <span className="font-mono text-[10px] text-neutral-400 block uppercase">{hero.year}</span>
                  <h4 className="text-xl font-black uppercase text-white tracking-wide mt-2">{hero.name}</h4>
                  <span className="text-xs text-red-400 font-mono tracking-widest uppercase mt-1 block">{hero.role}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {revealedHero && (
                <motion.div
                  key={revealedHero.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 relative overflow-hidden"
                >
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    REVELATION: {revealedHero.year}
                  </div>
                  <h4 className="text-2xl font-black text-white uppercase tracking-wider">{revealedHero.name}</h4>
                  <span className="text-sm text-cyan-400 font-mono tracking-wider uppercase block">{revealedHero.role}</span>
                  <blockquote className="mt-4 border-l-2 border-red-500 pl-4 italic text-neutral-300 text-sm">
                    "{revealedHero.quote}"
                  </blockquote>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
