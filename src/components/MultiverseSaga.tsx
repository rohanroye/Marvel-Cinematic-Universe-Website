import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, RefreshCw, Layers, Milestone } from 'lucide-react';

interface TimelineBranch {
  id: string;
  name: string;
  phase: 'Phase Four' | 'Phase Five' | 'Phase Six';
  events: string;
  anomalyLevel: string;
  glowColor: string;
  aesthetic: string;
}

const branches: TimelineBranch[] = [
  {
    id: 'branch-1',
    name: 'Sacred Timeline Shatter (Phase Four)',
    phase: 'Phase Four',
    events: 'Sylvie assassinates He Who Remains. The timeline fractures instantly into infinite parallel branches, triggering inter-dimensional incursions, bringing legacy heroes into No Way Home, and corrupting Wanda into the Scarlet Witch.',
    anomalyLevel: 'CRITICAL ANOMALY // CODE RED',
    glowColor: '#ef4444', // Red
    aesthetic: 'bg-red-500/5 border-red-500/20 text-red-400'
  },
  {
    id: 'branch-2',
    name: 'The Temporal Loom World Tree (Phase Five)',
    phase: 'Phase Five',
    events: 'Loki spends centuries mastering time. In a ultimate act of glorious purpose, he destroys the failing Temporal Loom, physically weaves all dying branched timelines with his own energy, and holds them together as the cosmic World Tree, Yggdrasil.',
    anomalyLevel: 'STABILIZED BY LOKI // GOD OF STORIES',
    glowColor: '#f59e0b', // Gold
    aesthetic: 'bg-amber-500/5 border-amber-500/20 text-amber-400'
  },
  {
    id: 'branch-3',
    name: 'The Battle of Realities (Phase Six)',
    phase: 'Phase Six',
    events: 'Incursions collide universes completely. Doctor Doom rises as the master architect of Battleworld, forcing surviving multiversal resistance groups to clash across realities for final existence.',
    anomalyLevel: 'COLLAPSE PROGRESSING // INCOMING DOOM',
    glowColor: '#10b981', // Green
    aesthetic: 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
  },
];

export const MultiverseSaga: React.FC = () => {
  const [activeBranch, setActiveBranch] = useState<TimelineBranch>(branches[0]);
  const [isShattered, setIsShattered] = useState<boolean>(false);

  const triggerShatter = () => {
    setIsShattered(prev => !prev);
  };

  return (
    <section id="multiverse-reality-distortion" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      {/* Absolute grid distortions */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.06),transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-20">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-purple-400 uppercase tracking-[0.4em]">Section Six</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 animate-pulse">
            THE MULTIVERSE SAGA
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Reality is no longer singular. Enter the Mirror Dimension, break the barriers of the Sacred Timeline, and explore the split-destiny pathways of Phase 4, 5, and 6.
          </p>
        </div>

        {/* Shatter Mirror Dimension Box */}
        <div className="mb-16">
          <div className="text-center mb-6">
            <button
              onClick={triggerShatter}
              id="shatter-reality-mirror-button"
              className="px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none"
            >
              {isShattered ? 'Assemble Mirror Dimension' : 'Shatter Mirror Dimension'}
            </button>
          </div>

          <div className="relative min-h-[220px] max-w-3xl mx-auto flex items-center justify-center">
            {/* Mirror shards layout */}
            <div className={`w-full grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700 ${
              isShattered ? 'scale-95 rotate-2' : 'scale-100'
            }`}>
              {[
                { title: 'Nexus Point A', desc: 'Anomalous timeline branch multiplying exponentially.', clip: 'polygon(0 0, 100% 0, 80% 100%, 0 100%)', trans: isShattered ? 'translate(-15px, -10px) rotate(-3deg)' : 'none' },
                { title: 'Doctor Strange portal', desc: 'Sling ring spatial coordinate connecting Earth-616 and Earth-838.', clip: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)', trans: isShattered ? 'translate(10px, 15px) rotate(4deg)' : 'none' },
                { title: 'TVA Null Zone', desc: 'Temporal voids where discarded universes dissolve under Cassandra Nova.', clip: 'polygon(0 0, 80% 0, 100% 100%, 20% 100%)', trans: isShattered ? 'translate(-5px, 20px) rotate(-2deg)' : 'none' },
              ].map((shard, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative overflow-hidden backdrop-blur transition-all duration-700"
                  style={{
                    clipPath: isShattered ? shard.clip : 'none',
                    transform: shard.trans,
                  }}
                >
                  <span className="font-mono text-[10px] text-purple-400 block uppercase tracking-widest">Shard 0{idx + 1}</span>
                  <h4 className="text-lg font-black uppercase text-white mt-2">{shard.title}</h4>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">{shard.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Branching timelines showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          
          {/* Branch Navigation - Span 5 Columns */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1">
              Navigate Timeline Pathways
            </span>

            {branches.map(br => (
              <button
                key={br.id}
                onClick={() => setActiveBranch(br)}
                id={`branch-btn-${br.id}`}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 flex flex-col focus:outline-none ${
                  activeBranch.id === br.id
                    ? 'bg-neutral-900 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.15)] scale-[1.01]'
                    : 'bg-neutral-900/40 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/20'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase">
                    {br.phase}
                  </span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: br.glowColor }} />
                </div>
                <h4 className="text-base font-black uppercase mt-2 text-white group-hover:text-purple-400">
                  {br.name.split('(')[0].trim()}
                </h4>
              </button>
            ))}
          </div>

          {/* Detailed Path Dashboard - Span 7 Columns */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-8 backdrop-blur shadow-2xl relative overflow-hidden"
              >
                {/* Decorative border bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: activeBranch.glowColor }}
                />

                <div className="flex justify-between items-start mb-6 pb-4 border-b border-neutral-800">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 block">Anomaly Parameter</span>
                    <span className="text-white font-mono text-xs font-bold mt-1 block">
                      {activeBranch.anomalyLevel}
                    </span>
                  </div>
                  <span className="bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono text-neutral-400 rounded uppercase tracking-wider">
                    SAGA: MULTIVERSE
                  </span>
                </div>

                <h3 className="text-2xl font-black uppercase tracking-wide text-white mb-4">
                  {activeBranch.name}
                </h3>

                <p className="text-neutral-300 leading-relaxed text-sm md:text-base">
                  {activeBranch.events}
                </p>

                {/* Simulated TVA warning stamp */}
                <div className={`mt-6 p-4 rounded-xl border text-xs font-mono flex items-center gap-3 ${activeBranch.aesthetic}`}>
                  <Layers className="w-5 h-5 animate-pulse" />
                  <div>
                    <span className="font-bold block uppercase">TVA Temporal Monitor:</span>
                    Branch is expanding. Nexus probability 100%. Watch coordinates for incursion risks.
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
