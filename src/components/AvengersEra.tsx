import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Zap, Flame, Sparkles, Sword } from 'lucide-react';

interface BattleMoment {
  id: string;
  title: string;
  year: number;
  location: string;
  description: string;
  emotionalHook: string;
  icon: React.ComponentType<any>;
  glowColor: string;
  quote: { text: string; author: string };
}

const battleMoments: BattleMoment[] = [
  {
    id: 'ny-battle',
    title: 'The Assembly (Battle of New York)',
    year: 2012,
    location: 'Midtown Manhattan, New York',
    description: 'When the Chitauri wormhole opened over Manhattan, the world’s most eccentric and divided figures had to stand as one. This historic nexus point solidified S.H.I.E.L.D.\'s "Avengers Initiative" and taught humanity that gods walked among them.',
    emotionalHook: 'The iconic 360-degree circular assembly amidst the concrete ruins, standing as a single shield against the cosmos.',
    icon: Shield,
    glowColor: 'rgba(56, 189, 248, 0.4)',
    quote: { text: "There was an idea, Stark knows this, called the Avengers Initiative. The idea was to bring together a group of remarkable people, to see if they could become something more.", author: "Nick Fury" }
  },
  {
    id: 'sokovia-battle',
    title: 'The Fracture (Battle of Sokovia)',
    year: 2015,
    location: 'Novi Grad, Sokovia',
    description: 'The creation of Ultron forced the Avengers to confront their deepest fears and collateral limits. As an entire city rose into the clouds as a world-ending meteor, the team fought to evacuate every civilian, leading to the ultimate birth of Vision and the fracture that would divide them in Civil War.',
    emotionalHook: 'The emotional realization of sacrifice: Vision standing alongside Wanda as they face the mechanical swarm of a rogue creator.',
    icon: Flame,
    glowColor: 'rgba(239, 68, 68, 0.4)',
    quote: { text: "You get hurt, hurt them back. You get killed... walk it off.", author: "Steve Rogers" }
  },
  {
    id: 'assemble-portal',
    title: 'The Triumph (Avengers Assemble)',
    year: 2019,
    location: 'Upstate NY Avengers Compound ruins',
    description: 'The absolute culmination of the Infinity Saga. With Captain America standing alone, shield shattered, facing Thanos’s entire armada, golden portals begin to warp across space. From Wakanda, Titan, and beyond, the fallen return to turn the tide of destiny.',
    emotionalHook: 'The legendary battle cry: "Avengers... Assemble." as thousands of cosmic warriors charge into final combat.',
    icon: Sword,
    glowColor: 'rgba(168, 85, 247, 0.4)',
    quote: { text: "We are in the endgame now.", author: "Doctor Strange" }
  }
];

export const AvengersEra: React.FC = () => {
  const [activeBattle, setActiveBattle] = useState<BattleMoment>(battleMoments[0]);
  const [lightningStrike, setLightningStrike] = useState<boolean>(false);

  const handleLightningClick = () => {
    setLightningStrike(true);
    setTimeout(() => setLightningStrike(false), 500);
  };

  return (
    <section id="the-avengers-era" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      {/* Blinding Lightning Flash overlay */}
      <AnimatePresence>
        {lightningStrike && (
          <motion.div
            key="lightning-strike"
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-40 bg-white pointer-events-none mix-blend-overlay"
          />
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-red-500 uppercase tracking-[0.4em]">Section Three</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            THE AVENGERS ERA
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Behold the emotional peaks, broken alliances, and legendary assembly points of Earth-616’s supreme tactical team.
          </p>
        </div>

        {/* Dynamic Battle Showdown Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Battle Selection Tabs - Span 4 Columns */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-2">
              Select Legendary Battle
            </span>

            {battleMoments.map(battle => {
              const isActive = activeBattle.id === battle.id;
              const Icon = battle.icon;

              return (
                <button
                  key={battle.id}
                  onClick={() => setActiveBattle(battle)}
                  id={`battle-btn-${battle.id}`}
                  className={`w-full p-6 rounded-2xl border text-left transition-all duration-300 flex items-center gap-4 group focus:outline-none ${
                    isActive
                      ? 'bg-neutral-900 border-red-500 shadow-[0_0_20px_rgba(240,19,30,0.15)] scale-[1.01]'
                      : 'bg-neutral-900/30 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/10'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                      isActive ? 'bg-red-600 text-white' : 'bg-white/5 text-neutral-400 group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-neutral-500 block uppercase">
                      {battle.year} // {battle.location.split(',')[1] || battle.location}
                    </span>
                    <h4 className="text-sm font-black uppercase text-white tracking-wide mt-1 group-hover:text-red-400 transition-colors duration-200">
                      {battle.title.split('(')[0].trim()}
                    </h4>
                  </div>
                </button>
              );
            })}

            {/* Simulated Lightning Hammer Trigger */}
            <button
              onClick={handleLightningClick}
              id="mjolnir-lightning-trigger"
              className="mt-6 flex items-center justify-center gap-2.5 p-4 rounded-xl border border-sky-500/20 bg-sky-500/5 hover:bg-sky-500/10 text-sky-400 hover:text-sky-300 transition-all duration-300 font-mono text-xs uppercase tracking-widest cursor-pointer focus:outline-none"
            >
              <Zap className="w-4.5 h-4.5 animate-bounce" />
              Summon Thor's Lightning
            </button>
          </div>

          {/* Epic Detail Dashboard - Span 8 Columns */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBattle.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="bg-neutral-900/60 border border-neutral-800 rounded-3xl p-8 backdrop-blur shadow-2xl relative overflow-hidden"
              >
                {/* Glowing backing blob */}
                <div
                  className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full blur-[100px] opacity-45 transition-all duration-500"
                  style={{ backgroundColor: activeBattle.glowColor }}
                />

                <div className="flex justify-between items-start mb-6 border-b border-neutral-800 pb-5">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 block">Location Coordinates</span>
                    <span className="text-neutral-300 font-medium text-sm mt-1 block">
                      {activeBattle.location}
                    </span>
                  </div>
                  <span className="bg-white/5 border border-white/10 px-3.5 py-1 text-[11px] font-mono text-neutral-400 rounded uppercase tracking-wider font-bold">
                    Class: Omega-Saga
                  </span>
                </div>

                <h3 className="text-3xl font-black uppercase tracking-wide text-white mb-4">
                  {activeBattle.title}
                </h3>

                <p className="text-neutral-300 leading-relaxed text-sm md:text-base mb-6">
                  {activeBattle.description}
                </p>

                {/* Emotional hook highlight */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6">
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1">
                    Emotional Nexus:
                  </span>
                  <p className="text-xs text-neutral-300 leading-relaxed italic">
                    {activeBattle.emotionalHook}
                  </p>
                </div>

                {/* Epic quote footer */}
                <div className="pt-6 border-t border-neutral-800">
                  <blockquote className="italic text-sm text-neutral-400 border-l-2 border-red-500 pl-4">
                    "{activeBattle.quote.text}"
                  </blockquote>
                  <cite className="block text-right text-xs font-mono text-neutral-500 uppercase mt-2">
                    — {activeBattle.quote.author}
                  </cite>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
