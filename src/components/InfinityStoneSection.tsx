import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Eye, Zap, RefreshCw, EyeOff } from 'lucide-react';

interface Stone {
  name: 'Space' | 'Mind' | 'Reality' | 'Power' | 'Time' | 'Soul';
  color: string;
  glowColor: string;
  item: string;
  power: string;
  firstShown: string;
  description: string;
  coordinate: string;
}

const stones: Stone[] = [
  {
    name: 'Space',
    color: '#38BDF8', // Sky blue
    glowColor: 'rgba(56, 189, 248, 0.8)',
    item: 'The Tesseract (Cube)',
    power: 'Teleportation & Portal Manipulation',
    firstShown: 'Thor (2011) / Captain America (2011)',
    description: 'Provides absolute control over space itself. Used by Red Skull to power weaponry, and by Loki to summon the Chitauri army during the Battle of New York.',
    coordinate: 'COORD: 002-VORTEX'
  },
  {
    name: 'Mind',
    color: '#EAB308', // Gold
    glowColor: 'rgba(234, 179, 8, 0.8)',
    item: 'Loki\'s Scepter / Vision\'s Forehead',
    power: 'Telepathy & Consciousness Ignition',
    firstShown: 'The Avengers (2012)',
    description: 'Grants control over minds, cognitive powers, and can ignite synthetic life. Created the super-intelligence Ultron, unlocked Wanda\'s Chaos magic, and gave life to Vision.',
    coordinate: 'COORD: 994-COGNITIVE'
  },
  {
    name: 'Reality',
    color: '#EF4444', // Dark Red
    glowColor: 'rgba(239, 68, 68, 0.8)',
    item: 'The Aether (Fluid)',
    power: 'Universal Laws Manipulation & Illusion',
    firstShown: 'Thor: The Dark World (2013)',
    description: 'Can transmute matter, violate natural laws, and create absolute physical illusions. Thanos used it to turn Drax to blocks and Star-Lord\'s gun bubble on Knowhere.',
    coordinate: 'COORD: 404-REALITY-BREAK'
  },
  {
    name: 'Power',
    color: '#A855F7', // Violet
    glowColor: 'rgba(168, 85, 247, 0.8)',
    item: 'The Orb',
    power: 'Energy Cataclysm & Physical Augmentation',
    firstShown: 'Guardians of the Galaxy (2014)',
    description: 'Grants control over all power and energy. Capable of obliterating entire planets on contact. Shared by the Guardians of the Galaxy to disintegrate Ronan.',
    coordinate: 'COORD: 777-KINETIC'
  },
  {
    name: 'Time',
    color: '#10B981', // Green
    glowColor: 'rgba(16, 185, 129, 0.8)',
    item: 'The Eye of Agamotto',
    power: 'Temporal Distortion & Paradox Looping',
    firstShown: 'Doctor Strange (2016)',
    description: 'Allows absolute manipulation of the local time stream, including rewinding, accelerating, and trapping supreme cosmic entities like Dormammu in endless loops.',
    coordinate: 'COORD: 888-TEMPORAL'
  },
  {
    name: 'Soul',
    color: '#F97316', // Orange
    glowColor: 'rgba(249, 115, 22, 0.8)',
    item: 'Vormir Altar Sacrifice',
    power: 'Sentience Assessment & Soul Trapping',
    firstShown: 'Avengers: Infinity War (2018)',
    description: 'The most mysterious stone, requiring the exchange of what the seeker loves most: "A soul for a soul." Houses an peaceful, infinite pocket dimension.',
    coordinate: 'COORD: 001-SENTIENT'
  },
];

interface InfinityStoneSectionProps {
  onStoneSelect: (color: string, name: string) => void;
  activeStoneName: string | null;
}

export const InfinityStoneSection: React.FC<InfinityStoneSectionProps> = ({
  onStoneSelect,
  activeStoneName,
}) => {
  const [selectedStone, setSelectedStone] = useState<Stone>(stones[0]);
  const [isWarping, setIsWarping] = useState<boolean>(false);

  const handleSelect = (stone: Stone) => {
    setSelectedStone(stone);
    onStoneSelect(stone.color, stone.name);
    
    // Trigger visual feedback flash
    setIsWarping(true);
    setTimeout(() => setIsWarping(false), 800);
  };

  return (
    <section id="infinity-stones-experience" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Absolute background effects based on active stone */}
      <AnimatePresence>
        {isWarping && (
          <motion.div
            key="warp-flash"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ backgroundColor: selectedStone.color + '15' }}
          />
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-red-500 uppercase tracking-[0.4em]">Singularities</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            THE INFINITY STONES
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Six primordial crystals created before the universe itself, representing fundamental aspects of existence. Interact with each to bend reality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Stones orbiting / interactives */}
          <div className="flex flex-col items-center justify-center relative min-h-[350px]">
            {/* Holographic Circle Orbit path */}
            <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-white/10 animate-spin-slow" />
            <div className="absolute w-[180px] h-[180px] rounded-full border border-neutral-800" />

            {/* Glowing active stone back-illumination */}
            <div
              className="absolute w-44 h-44 rounded-full blur-[80px] transition-all duration-1000 opacity-60"
              style={{ backgroundColor: selectedStone.color }}
            />

            {/* Center Core element */}
            <div className="absolute z-10 text-center pointer-events-none">
              <span className="text-xs font-mono text-neutral-500 block uppercase">Active Essence</span>
              <span className="text-lg font-black tracking-widest block" style={{ color: selectedStone.color }}>
                {selectedStone.name.toUpperCase()}
              </span>
              <span className="text-[9px] font-mono text-neutral-400 block mt-1">{selectedStone.coordinate}</span>
            </div>

            {/* Orbiting individual stones */}
            {stones.map((stone, idx) => {
              const angle = (idx * 360) / stones.length;
              const isCurrent = selectedStone.name === stone.name;
              
              return (
                <button
                  key={stone.name}
                  onClick={() => handleSelect(stone)}
                  id={`stone-${stone.name.toLowerCase()}`}
                  className="absolute w-12 h-16 cursor-pointer flex flex-col items-center justify-center group focus:outline-none focus:ring-0"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`,
                  }}
                >
                  {/* Glowing hexagonal crystal shape */}
                  <div
                    className={`w-8 h-10 transition-all duration-500 ${
                      isCurrent
                        ? 'scale-125 border-white shadow-[0_0_25px_currentColor]'
                        : 'scale-100 opacity-60 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{
                      color: stone.color,
                      backgroundColor: isCurrent ? stone.color : stone.color + '40',
                      border: '2px solid',
                      borderColor: isCurrent ? '#fff' : stone.color + '80',
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  />
                  {/* Hover tooltips */}
                  <span
                    className="absolute -bottom-6 text-[10px] font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: stone.color }}
                  >
                    {stone.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Stone properties Display */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStone.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-8 backdrop-blur shadow-2xl relative overflow-hidden"
              >
                {/* Holographic matrix line ornament */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: selectedStone.color }}
                />

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Primordial Gem</span>
                    <h3 className="text-4xl font-extrabold tracking-wide mt-1" style={{ color: selectedStone.color }}>
                      {selectedStone.name} Stone
                    </h3>
                  </div>
                  <span className="bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono text-neutral-400 rounded uppercase tracking-wider">
                    {selectedStone.coordinate}
                  </span>
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-neutral-500 block font-mono text-[11px] uppercase tracking-wider">Key Container</span>
                    <span className="text-neutral-200 font-medium text-base">{selectedStone.item}</span>
                  </div>

                  <div>
                    <span className="text-neutral-500 block font-mono text-[11px] uppercase tracking-wider">Cosmic Authority</span>
                    <span className="text-neutral-200 font-medium text-base">{selectedStone.power}</span>
                  </div>

                  <div>
                    <span className="text-neutral-500 block font-mono text-[11px] uppercase tracking-wider">First Appearance</span>
                    <span className="text-neutral-300 text-sm">{selectedStone.firstShown}</span>
                  </div>

                  <div className="pt-2">
                    <span className="text-neutral-500 block font-mono text-[11px] uppercase tracking-wider mb-1">Chronological Legacy</span>
                    <p className="text-neutral-300 leading-relaxed text-sm">
                      {selectedStone.description}
                    </p>
                  </div>
                </div>

                {/* Simulated distortion trigger action */}
                <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-wrap gap-4">
                  <button
                    onClick={() => handleSelect(selectedStone)}
                    id="trigger-distortion-button"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-widest transition-all duration-300 border focus:outline-none"
                    style={{
                      backgroundColor: selectedStone.color + '15',
                      borderColor: selectedStone.color,
                      color: selectedStone.color,
                    }}
                  >
                    <Sparkles className="w-4 h-4 animate-spin-slow" />
                    Trigger {selectedStone.name} Singularity
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
