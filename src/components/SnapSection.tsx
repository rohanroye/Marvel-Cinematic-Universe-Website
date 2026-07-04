import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mcuHeroes, Hero } from '../data/timelineData';
import { Shield, Sparkles, RefreshCw, Zap, Skull, Compass } from 'lucide-react';

interface FadingHero {
  id: string;
  name: string;
  actor: string;
  alterEgo: string;
}

const victims: FadingHero[] = [
  { id: 'spiderman', name: 'Spider-Man', alterEgo: 'Peter Parker', actor: 'Tom Holland' },
  { id: 'doctorstrange', name: 'Doctor Strange', alterEgo: 'Stephen Strange', actor: 'Benedict Cumberbatch' },
  { id: 'wanda', name: 'Scarlet Witch', alterEgo: 'Wanda Maximoff', actor: 'Elizabeth Olsen' },
  { id: 'blackpanther', name: 'Black Panther', alterEgo: "T'Challa", actor: 'Chadwick Boseman' },
  { id: 'star-lord', name: 'Star-Lord', alterEgo: 'Peter Quill', actor: 'Chris Pratt' },
  { id: 'bucky', name: 'Winter Soldier', alterEgo: 'Bucky Barnes', actor: 'Sebastian Stan' },
];

interface SnapSectionProps {
  onSnapStateChange: (isSnapped: boolean) => void;
}

export const SnapSection: React.FC<SnapSectionProps> = ({ onSnapStateChange }) => {
  const [isSnapped, setIsSnapped] = useState<boolean>(false);
  const [isAssembling, setIsAssembling] = useState<boolean>(false);
  const [activeStoneIdx, setActiveStoneIdx] = useState<number>(-1);

  const handleSnap = () => {
    setIsSnapped(true);
    setIsAssembling(false);
    onSnapStateChange(true);
  };

  const handleAssemble = () => {
    setIsAssembling(true);
    setIsSnapped(false);
    onSnapStateChange(false);
  };

  return (
    <section id="decimation-snap-sequence" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      {/* Absolute dark void background overlay */}
      <div className={`absolute inset-0 bg-neutral-950/40 pointer-events-none transition-all duration-1000 z-10 ${
        isSnapped ? 'bg-neutral-950/90' : ''
      }`} />

      <div className="max-w-6xl mx-auto w-full relative z-20">
        
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-red-500 uppercase tracking-[0.4em]">Section Five</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-purple-500 to-amber-500">
            THE SNAP & ASSEMBLING
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Thanos gathered the six singularities, snapping his fingers to decimate 50% of the universe. Trigger the Decimation, and see who survives, then activate the Quantum Time Heist to bring them back.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Holographic Gauntlet controls */}
          <div className="bg-neutral-900/50 border border-neutral-800/80 p-8 rounded-3xl backdrop-blur relative overflow-hidden flex flex-col items-center">
            
            <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[10px] text-neutral-500 uppercase">
              <Skull className="w-3.5 h-3.5 text-purple-400" />
              SAGA CLIMAX // THE INIFINITY GAUNTLET
            </div>

            {/* Glowing Gauntlet Ring HUD */}
            <div className="relative w-72 h-72 flex items-center justify-center mt-6">
              
              {/* Outer ticking cosmic circle */}
              <div className="absolute w-64 h-64 rounded-full border-2 border-neutral-800 border-dashed animate-spin-slow" />
              
              {/* Core glow */}
              <div className={`absolute w-44 h-44 rounded-full blur-[80px] transition-all duration-1000 opacity-60 ${
                isSnapped ? 'bg-purple-900 shadow-[0_0_50px_rgba(168,85,247,0.3)]' : 'bg-red-900'
              }`} />

              {/* Six Stones slots around center */}
              {[
                { color: '#38bdf8', name: 'Space' },
                { color: '#eab308', name: 'Mind' },
                { color: '#ef4444', name: 'Reality' },
                { color: '#a855f7', name: 'Power' },
                { color: '#10b981', name: 'Time' },
                { color: '#f97316', name: 'Soul' }
              ].map((st, i) => (
                <div
                  key={st.name}
                  className={`absolute w-8 h-10 rounded flex items-center justify-center border transition-all duration-500 ${
                    isSnapped 
                      ? 'scale-110 shadow-[0_0_15px_currentColor]' 
                      : 'scale-90 opacity-40'
                  }`}
                  style={{
                    color: st.color,
                    borderColor: st.color,
                    backgroundColor: isSnapped ? st.color : 'transparent',
                    transform: `rotate(${i * 60}deg) translateY(-100px) rotate(-${i * 60}deg)`,
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  }}
                  onMouseEnter={() => setActiveStoneIdx(i)}
                  onMouseLeave={() => setActiveStoneIdx(-1)}
                />
              ))}

              {/* Action Snap Trigger Button */}
              <AnimatePresence mode="wait">
                {!isSnapped ? (
                  <motion.button
                    key="snap-btn"
                    onClick={handleSnap}
                    id="snap-trigger-gauntlet-button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative z-20 w-32 h-32 rounded-full bg-neutral-950 border-4 border-purple-500 text-purple-400 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)] cursor-pointer group hover:scale-105 active:scale-95 transition-all duration-150 focus:outline-none"
                  >
                    <Skull className="w-8 h-8 animate-pulse mb-1" />
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em]">
                      SNAP
                    </span>
                    <span className="text-[8px] font-mono text-neutral-500 block mt-0.5">DECIMATE</span>
                  </motion.button>
                ) : (
                  <motion.button
                    key="assemble-btn"
                    onClick={handleAssemble}
                    id="assemble-trigger-heroes-button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative z-20 w-32 h-32 rounded-full bg-neutral-950 border-4 border-amber-400 text-amber-400 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.4)] cursor-pointer group hover:scale-105 active:scale-95 transition-all duration-150 focus:outline-none"
                  >
                    <Sparkles className="w-8 h-8 animate-bounce mb-1 text-amber-400" />
                    <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em]">
                      ASSEMBLE
                    </span>
                    <span className="text-[8px] font-mono text-neutral-500 block mt-0.5">RESTORE</span>
                  </motion.button>
                )}
              </AnimatePresence>

            </div>

            {/* Simulated Live Info readout */}
            <div className="w-full mt-10 text-center font-mono text-xs">
              <span className="text-neutral-500 uppercase">Universal Survival Probability:</span>{' '}
              <span className={`font-bold ${isSnapped ? 'text-red-500 animate-pulse' : 'text-green-400'}`}>
                {isSnapped ? '50.00000000%' : '100.00000000%'}
              </span>
            </div>

          </div>

          {/* Right Side: Victims Grid turning to ashes */}
          <div className="space-y-6">
            <div className="border-l-2 border-purple-500 pl-6 space-y-2">
              <span className="font-mono text-xs text-purple-400 uppercase tracking-widest">Temporal Casualties</span>
              <h3 className="text-3xl font-black uppercase tracking-wider text-white">
                The Disintegrated
              </h3>
              <p className="text-neutral-400 text-sm">
                When the snap occurs, watch as beloved heroes and reality parameters fade away into the temporal ash stream. Turn the cosmic clock to see them reassemble.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {victims.map((vic, index) => (
                <AnimatePresence key={vic.id} mode="popLayout">
                  {!isSnapped ? (
                    // Regular Alive Card
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{
                        opacity: [1, 0.4, 0.1, 0],
                        scale: [1, 0.9, 0.8, 0.6],
                        filter: ['blur(0px)', 'blur(2px)', 'blur(6px)', 'blur(10px)'],
                        y: -40,
                      }}
                      transition={{ duration: 1.5, delay: index * 0.1, ease: 'easeOut' }}
                      className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 text-center relative overflow-hidden h-36 flex flex-col justify-between"
                    >
                      <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded text-[9px] font-mono uppercase font-bold self-center">
                        Active Essence
                      </span>
                      <h4 className="text-lg font-black uppercase mt-2 tracking-wide text-white">
                        {vic.name}
                      </h4>
                      <span className="text-[10px] text-neutral-400 font-mono mt-1">
                        {vic.alterEgo}
                      </span>
                    </motion.div>
                  ) : (
                    // Disintegrated Ash Card Placeholder
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 0.25, scale: 0.9 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                      className="p-5 rounded-2xl border border-dashed border-neutral-800 text-center flex flex-col justify-center h-36 bg-neutral-950/60"
                    >
                      <Skull className="w-5 h-5 mx-auto text-neutral-600 animate-pulse" />
                      <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest mt-2 block">
                        Faded to Dust
                      </span>
                      <span className="text-[9px] text-neutral-600 font-mono mt-0.5">
                        Decimated
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>

            {/* Post-snap commentary banner */}
            <AnimatePresence>
              {isSnapped && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-2xl bg-purple-500/5 border border-purple-500/20 text-xs font-mono text-neutral-300 leading-relaxed"
                >
                  <strong className="text-purple-400 uppercase">Warning:</strong> "We lost, all of us. We lost friends. We lost family. We lost a part of ourselves. This is the fight of our lives." Steve Rogers, 2023.
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
};
