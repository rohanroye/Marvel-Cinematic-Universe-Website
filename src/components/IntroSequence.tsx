import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Shield, Zap, CircleDot, RefreshCw, Milestone } from 'lucide-react';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [step, setStep] = useState<number>(0);
  const [flashArtifact, setFlashArtifact] = useState<string | null>(null);

  // Timed sequence steps
  useEffect(() => {
    // Step 0: Total darkness
    // Step 1: Single particle/energy spark (1.5s)
    const t1 = setTimeout(() => setStep(1), 800);

    // Step 2: Particles multiply, cosmic universe starts forming (2s)
    const t2 = setTimeout(() => setStep(2), 2500);

    // Step 3: Portal vortex begins opening, fast camera zoom (2s)
    const t3 = setTimeout(() => setStep(3), 4500);

    // Step 4: Cinematic Flashes of MCU relics (3s)
    const t4 = setTimeout(() => {
      setStep(4);
      triggerFlashes();
    }, 6500);

    // Step 5: Universe expands, massive title card appears (3.5s)
    const t5 = setTimeout(() => setStep(5), 9800);

    // Step 6: Complete fly-through into website
    const t6 = setTimeout(() => {
      setStep(6);
      setTimeout(onComplete, 1200); // Wait for transition fade
    }, 13800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [onComplete]);

  const triggerFlashes = () => {
    const artifacts = ['arc_reactor', 'shield', 'lightning', 'stones', 'avengers'];
    artifacts.forEach((art, index) => {
      setTimeout(() => {
        setFlashArtifact(art);
        // Clear flash briefly between items
        setTimeout(() => setFlashArtifact(null), 450);
      }, index * 600);
    });
  };

  return (
    <div id="intro-container" className="fixed inset-0 z-50 bg-neutral-950 flex flex-col items-center justify-center overflow-hidden font-sans select-none">
      {/* Dynamic Ambient Background Sparkles & Vortex simulation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.8, scale: step >= 3 ? 2.5 : 1 }}
            transition={{ duration: 4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* Spinning space nebulae effect */}
            <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-r from-red-600/10 via-purple-600/10 to-cyan-600/10 blur-[120px] animate-spin-slow" />
          </motion.div>
        )}

        {/* Portal Portal Ring Visual */}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.1, rotate: 0 }}
            animate={{ opacity: [0, 0.9, 1, 0], scale: 6, rotate: 360 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border-4 border-amber-500/40 border-dashed blur-[2px]"
          />
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Mysterious spark appearing in complete darkness */}
        {step === 1 && (
          <motion.div
            key="spark"
            initial={{ opacity: 0, scale: 0.1 }}
            animate={{
              opacity: [0, 1, 0.8, 1],
              scale: [0.1, 1.2, 0.9, 1],
              boxShadow: ["0 0 10px #f0131e", "0 0 40px #eab308", "0 0 100px #38bdf8"],
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
            className="w-4 h-4 rounded-full bg-white relative flex items-center justify-center"
          >
            <div className="absolute w-24 h-24 bg-cyan-400/20 rounded-full blur-xl animate-ping" />
            <div className="absolute w-12 h-12 bg-amber-400/30 rounded-full blur-md" />
          </motion.div>
        )}

        {/* Step 2: Cosmic universe forming */}
        {step === 2 && (
          <motion.div
            key="cosmic-birth"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center px-4 max-w-xl"
          >
            <motion.p
              initial={{ tracking: '0.1em' }}
              animate={{ tracking: '0.4em' }}
              transition={{ duration: 2 }}
              className="font-mono text-xs text-neutral-500 uppercase"
            >
              Temporal Coordinate: Earth-616
            </motion.p>
            <h2 className="mt-3 text-2xl font-bold text-neutral-200 tracking-wider font-sans uppercase">
              In the Beginning, the Multiverse formed...
            </h2>
          </motion.div>
        )}

        {/* Step 3: Travelling through portal */}
        {step === 3 && (
          <motion.div
            key="portal-vortex"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <p className="font-mono text-xs text-amber-500 animate-pulse uppercase tracking-[0.3em]">
              Vortex Opening
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-white mt-4 uppercase tracking-[0.2em] italic font-sans font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-600">
              Entering Timeline
            </h1>
          </motion.div>
        )}

        {/* Step 4: Artifact Flashes */}
        {step === 4 && (
          <div key="flashes" className="absolute inset-0 flex items-center justify-center bg-black">
            {/* Quick blinding background lightning flash */}
            {flashArtifact && (
              <motion.div
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-white/10 pointer-events-none mix-blend-overlay"
              />
            )}

            <AnimatePresence mode="wait">
              {flashArtifact === 'arc_reactor' && (
                <motion.div
                  key="reactor"
                  initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
                  animate={{ opacity: 1, scale: 1.2, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  {/* Glowing Arc Reactor SVG representation */}
                  <div className="relative w-40 h-40 flex items-center justify-center rounded-full border-4 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.6)] bg-black">
                    <div className="absolute w-28 h-28 rounded-full border-2 border-dashed border-cyan-300 animate-spin-slow" />
                    {/* Inner segments */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-3 h-10 bg-cyan-400/90"
                        style={{
                          transform: `rotate(${i * 45}deg) translateY(-48px)`,
                          clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                        }}
                      />
                    ))}
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-cyan-200 shadow-[0_0_20px_#fff]" />
                  </div>
                  <span className="text-cyan-400 font-mono text-xs uppercase tracking-[0.4em] mt-6 animate-pulse">
                    MARK I perfect
                  </span>
                </motion.div>
              )}

              {flashArtifact === 'shield' && (
                <motion.div
                  key="shield-art"
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  exit={{ opacity: 0, scale: 1.6 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-40 h-40 rounded-full border-8 border-red-600 bg-blue-900 shadow-[0_0_40px_rgba(220,38,38,0.5)] flex items-center justify-center overflow-hidden">
                    {/* Ring 2 (Silver) */}
                    <div className="w-32 h-32 rounded-full border-[10px] border-neutral-300 bg-red-600 flex items-center justify-center">
                      {/* Ring 3 (Blue Core) */}
                      <div className="w-20 h-20 rounded-full bg-blue-700 flex items-center justify-center">
                        {/* Silver Star */}
                        <svg className="w-12 h-12 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192L12 .587z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <span className="text-red-500 font-mono text-xs uppercase tracking-[0.4em] mt-6">
                    Vibranium Core
                  </span>
                </motion.div>
              )}

              {flashArtifact === 'lightning' && (
                <motion.div
                  key="lightning-art"
                  initial={{ opacity: 0, scale: 0.3, rotate: 15 }}
                  animate={{ opacity: 1, scale: 1.2, rotate: -5 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* Bolt Icon */}
                    <Zap className="w-24 h-24 text-sky-400 fill-sky-200 animate-bounce shadow-[0_0_50px_rgba(56,189,248,0.8)]" />
                    {/* Lightning sparks overlay */}
                    <div className="absolute inset-0 bg-sky-400/10 rounded-full animate-ping blur-xl" />
                  </div>
                  <span className="text-sky-400 font-mono text-xs uppercase tracking-[0.4em] mt-2">
                    God of Thunder
                  </span>
                </motion.div>
              )}

              {flashArtifact === 'stones' && (
                <motion.div
                  key="stones-art"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1.1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* Six Infinity Stones orbiting */}
                    {[
                      { color: '#38bdf8', name: 'Space', angle: 0 },
                      { color: '#eab308', name: 'Mind', angle: 60 },
                      { color: '#dc2626', name: 'Reality', angle: 120 },
                      { color: '#a855f7', name: 'Power', angle: 180 },
                      { color: '#10b981', name: 'Time', angle: 240 },
                      { color: '#ea580c', name: 'Soul', angle: 300 }
                    ].map((stone, idx) => (
                      <motion.div
                        key={idx}
                        animate={{
                          scale: [1, 1.3, 1],
                        }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: idx * 0.15 }}
                        className="absolute w-6 h-8 rounded-full flex items-center justify-center shadow-[0_0_15px_currentColor]"
                        style={{
                          color: stone.color,
                          backgroundColor: stone.color,
                          transform: `rotate(${stone.angle}deg) translateY(-54px) rotate(-${stone.angle}deg)`,
                          clipPath: 'polygon(50% 0%, 100% 30%, 100% 70%, 50% 100%, 0% 70%, 0% 30%)',
                        }}
                      />
                    ))}
                    <div className="text-white text-xs font-mono font-bold uppercase tracking-widest text-center">
                      SINGULARITIES
                    </div>
                  </div>
                  <span className="text-purple-400 font-mono text-xs uppercase tracking-[0.4em] mt-4">
                    Infinity Saga
                  </span>
                </motion.div>
              )}

              {flashArtifact === 'avengers' && (
                <motion.div
                  key="avengers-art"
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 1.3 }}
                  exit={{ opacity: 0, scale: 2 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center"
                >
                  <div className="w-40 h-40 flex items-center justify-center text-white font-sans text-9xl font-black tracking-tighter border-8 border-white/90 rounded-full shadow-[0_0_60px_rgba(255,255,255,0.7)]">
                    A
                  </div>
                  <span className="text-white font-bold font-mono text-sm uppercase tracking-[0.5em] mt-8">
                    ASSEMBLE
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Step 5: Massive title card with cinematic typography */}
        {step === 5 && (
          <motion.div
            key="main-titles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 2.2, filter: 'blur(20px)' }}
            transition={{ duration: 3.5, ease: 'easeOut' }}
            className="text-center px-4 max-w-4xl flex flex-col items-center"
          >
            {/* Marvel Box Label */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="bg-red-600 px-4 py-1 text-white font-black uppercase text-xl tracking-[0.25em] font-sans border-2 border-white shadow-[0_0_30px_rgba(240,19,30,0.6)]"
            >
              MARVEL
            </motion.div>

            {/* Massive Epic Headline */}
            <motion.h1
              initial={{ tracking: '0.1em', y: 30 }}
              animate={{ tracking: '0.22em', y: 0 }}
              transition={{ delay: 0.4, duration: 2, ease: "easeOut" }}
              className="text-4xl md:text-7xl font-black mt-6 tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-400 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
            >
              CINEMATIC UNIVERSE
            </motion.h1>

            {/* Cinematic subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 1.4, duration: 1.5 }}
              className="text-neutral-400 font-mono text-sm md:text-base uppercase tracking-[0.5em] mt-6"
            >
              From Iron Man to the Multiverse
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 1.8, ease: "easeInOut" }}
              className="w-48 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent mt-8"
            />
          </motion.div>
        )}

        {/* Step 6: Zoom in & Whiteout fade out */}
        {step === 6 && (
          <motion.div
            key="whiteout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-neutral-950 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 40, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="w-10 h-10 rounded-full bg-cyan-400/30 blur-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip button for comfortable repeated visits */}
      <button
        onClick={onComplete}
        id="skip-intro-button"
        className="absolute bottom-8 right-8 text-neutral-500 hover:text-white transition-colors duration-300 font-mono text-xs uppercase tracking-[0.2em] bg-white/5 hover:bg-white/10 px-4 py-2 rounded border border-neutral-800 backdrop-blur"
      >
        Skip Prologue
      </button>
    </div>
  );
};
