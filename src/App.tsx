import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CosmicCanvas } from './components/CosmicCanvas';
import { IntroSequence } from './components/IntroSequence';
import { TheBeginning } from './components/TheBeginning';
import { InfinitySagaJourney } from './components/InfinitySagaJourney';
import { AvengersEra } from './components/AvengersEra';
import { InfinityStoneSection } from './components/InfinityStoneSection';
import { SnapSection } from './components/SnapSection';
import { MultiverseSaga } from './components/MultiverseSaga';
import { HeroMap } from './components/HeroMap';
import { CompleteTimelineCatalog } from './components/CompleteTimelineCatalog';
import { Music, Volume2, VolumeX, Flame, Shield, Compass, Sparkles } from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [canvasMode, setCanvasMode] = useState<'ambient' | 'portal' | 'snap' | 'multiverse' | 'stones'>('ambient');
  const [activeStoneColor, setActiveStoneColor] = useState<string>('#38BDF8');
  const [activeStoneName, setActiveStoneName] = useState<string | null>(null);
  const [isSnapped, setIsSnapped] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true);

  // Dynamically alter canvas mode based on user actions
  useEffect(() => {
    if (showIntro) {
      setCanvasMode('portal');
    } else if (isSnapped) {
      setCanvasMode('snap');
    } else if (activeStoneName) {
      setCanvasMode('stones');
    } else {
      setCanvasMode('ambient');
    }
  }, [showIntro, isSnapped, activeStoneName]);

  const handleStoneSelection = (color: string, name: string) => {
    setActiveStoneColor(color);
    setActiveStoneName(name);
    // Reset stone mode after a brief spell
    setTimeout(() => {
      setActiveStoneName(null);
    }, 6000);
  };

  const restartExperience = () => {
    setShowIntro(true);
    setIsSnapped(false);
    setActiveStoneName(null);
  };

  return (
    <div id="mcu-museum-application-root" className="bg-neutral-950 text-white min-h-screen font-sans relative selection:bg-red-600 selection:text-white">
      {/* Immersive Cosmic background particle canvas */}
      <CosmicCanvas
        mode={canvasMode}
        activeStoneColor={activeStoneColor}
        intensity={isSnapped ? 0.35 : 0.6}
      />

      {/* Cinematic opening sequence */}
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroSequence onComplete={() => setShowIntro(false)} />
        ) : (
          <motion.div
            key="museum-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="relative z-10"
          >
            {/* Elegant Cinematic Header */}
            <header className="sticky top-0 z-30 bg-neutral-950/65 backdrop-blur border-b border-neutral-900/60 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-red-600 px-3 py-0.5 text-white font-black uppercase text-xs tracking-wider border border-white/20">
                  MARVEL
                </div>
                <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.2em] hidden sm:inline-block">
                  Chronicle Nexus
                </span>
              </div>

              {/* Navigation links */}
              <nav className="hidden md:flex items-center gap-6 text-[10px] font-mono uppercase tracking-[0.15em] text-neutral-400">
                <a href="#the-beginning-phase" className="hover:text-red-500 transition-colors duration-200">Beginning</a>
                <a href="#infinity-saga-journey" className="hover:text-amber-500 transition-colors duration-200">Infinity Saga</a>
                <a href="#the-avengers-era" className="hover:text-red-500 transition-colors duration-200">Avengers Era</a>
                <a href="#infinity-stones-experience" className="hover:text-cyan-400 transition-colors duration-200">Stones</a>
                <a href="#decimation-snap-sequence" className="hover:text-purple-400 transition-colors duration-200">Snap</a>
                <a href="#multiverse-reality-distortion" className="hover:text-pink-400 transition-colors duration-200">Multiverse</a>
                <a href="#hero-universe-map" className="hover:text-cyan-400 transition-colors duration-200">Galaxy Map</a>
                <a href="#complete-timeline-catalog-outro" className="hover:text-white transition-colors duration-200">Catalog</a>
              </nav>

              {/* Simulated Ambient Sound toggle & Replay Prologue */}
              <div className="flex items-center gap-3">
                <button
                  onClick={restartExperience}
                  id="replay-intro-btn"
                  className="px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-mono text-neutral-300 uppercase tracking-wider transition-colors"
                >
                  Replay Prologue
                </button>

                <button
                  onClick={() => setIsAudioMuted(!isAudioMuted)}
                  id="toggle-audio-mute-button"
                  className="p-2 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors focus:outline-none"
                  title="Simulate cinematic background theme"
                >
                  {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse text-red-500" />}
                </button>
              </div>
            </header>

            {/* Main Interactive Museum Content */}
            <main className="space-y-0">
              
              {/* Cinematic Quote banner separator */}
              <div className="bg-neutral-950 py-12 px-6 border-b border-neutral-900/60 text-center relative overflow-hidden">
                <div className="max-w-3xl mx-auto space-y-2">
                  <span className="font-mono text-[10px] text-red-500 uppercase tracking-[0.4em] block">Prologue Quote</span>
                  <p className="text-sm md:text-base italic text-neutral-400 font-serif leading-relaxed">
                    "I am Iron Man." — Tony Stark, starting the cosmic epoch.
                  </p>
                </div>
              </div>

              {/* Section 1: The Beginning (Arc Reactor & early assembly) */}
              <TheBeginning />

              {/* Section 2: Infinity Saga Timeline Chronology Slider */}
              <InfinitySagaJourney />

              {/* Section 3: The Avengers Era (NYC, Sokovia, Endgame portals) */}
              <AvengersEra />

              {/* Section 4: Infinity Stones interactive nodes */}
              <InfinityStoneSection
                onStoneSelect={handleStoneSelection}
                activeStoneName={activeStoneName}
              />

              {/* Section 5: Decimation & The Snap */}
              <SnapSection onSnapStateChange={setIsSnapped} />

              {/* Section 6: Multiverse Saga (Reality Breaking) */}
              <MultiverseSaga />

              {/* Section 7: Character Universe constellation orbit Map */}
              <HeroMap />

              {/* Section 8 & 9: Definitive searchable catalog list & Outro finale */}
              <CompleteTimelineCatalog onRestart={restartExperience} />

            </main>

            {/* Seamless, unrequested metadata-free minimalist footer */}
            <footer className="bg-neutral-950 py-12 px-6 border-t border-neutral-900/60 text-center relative overflow-hidden">
              <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-neutral-500 font-mono">
                <span>© 2026 Marvel Studios. Interactive timeline compiled chronologically.</span>
                <span className="uppercase tracking-widest text-[10px]">
                  Earth-616 Sentinel Network Active
                </span>
              </div>
            </footer>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
