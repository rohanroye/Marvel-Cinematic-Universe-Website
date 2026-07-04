import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mcuMovies, Movie } from '../data/timelineData';
import { Sparkles, Search, Compass, RefreshCw, Star, Info, CircleEqual } from 'lucide-react';

interface CompleteTimelineCatalogProps {
  onRestart: () => void;
}

export const CompleteTimelineCatalog: React.FC<CompleteTimelineCatalogProps> = ({ onRestart }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [phaseFilter, setPhaseFilter] = useState<string>('All');
  const [orderBy, setOrderBy] = useState<'chronological' | 'release'>('release');
  const [isUniverseCollapsing, setIsUniverseCollapsing] = useState<boolean>(false);

  // Sorting and Filtering
  const filteredList = mcuMovies
    .filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.charactersIntroduced.some(char => char.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (movie.infinityStoneInvolved && movie.infinityStoneInvolved.name.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesPhase = phaseFilter === 'All' || movie.phase === phaseFilter;

      return matchesSearch && matchesPhase;
    })
    .sort((a, b) => {
      if (orderBy === 'chronological') {
        return a.chronologicalOrder - b.chronologicalOrder;
      } else {
        // Sort by release date/year
        if (a.releaseYear !== b.releaseYear) {
          return a.releaseYear - b.releaseYear;
        }
        return a.chronologicalOrder - b.chronologicalOrder;
      }
    });

  const handleCollapseClick = () => {
    setIsUniverseCollapsing(true);
    // Automatically reset or scroll back to top after some seconds of collapse
    setTimeout(() => {
      setIsUniverseCollapsing(false);
      onRestart();
    }, 6000);
  };

  return (
    <section id="complete-timeline-catalog-outro" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-red-500 uppercase tracking-[0.4em]">Section Eight & Nine</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            THE CHRONICLE ARCHIVES
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            The complete, definitive timeline logs. Toggle between release sequence or chronological order to understand how events weave across decades.
          </p>
        </div>

        {/* Search and Filters Hub */}
        <div className="bg-neutral-900/40 border border-neutral-800 p-6 rounded-3xl backdrop-blur mb-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search movie, character, stone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 font-sans text-neutral-200"
              />
            </div>

            {/* Filter Phase dropdown */}
            <div className="relative">
              <select
                value={phaseFilter}
                onChange={(e) => setPhaseFilter(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-2.5 px-4 text-sm text-neutral-300 focus:outline-none focus:border-red-500 transition-all duration-300 font-sans"
              >
                <option value="All">All Phases</option>
                <option value="Phase One">Phase One</option>
                <option value="Phase Two">Phase Two</option>
                <option value="Phase Three">Phase Three</option>
                <option value="Phase Four">Phase Four</option>
                <option value="Phase Five">Phase Five</option>
                <option value="Phase Six">Phase Six</option>
              </select>
            </div>

            {/* Ordering Toggle */}
            <div className="flex bg-neutral-950 p-1 rounded-xl border border-neutral-800">
              <button
                onClick={() => setOrderBy('release')}
                className={`flex-1 py-1.5 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 focus:outline-none ${
                  orderBy === 'release'
                    ? 'bg-neutral-900 text-white font-bold shadow'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Release Order
              </button>
              <button
                onClick={() => setOrderBy('chronological')}
                className={`flex-1 py-1.5 text-xs font-mono uppercase tracking-wider rounded-lg transition-all duration-300 focus:outline-none ${
                  orderBy === 'chronological'
                    ? 'bg-neutral-900 text-white font-bold shadow'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Chronological
              </button>
            </div>

          </div>

          <div className="flex flex-wrap items-center justify-between text-xs font-mono text-neutral-500 pt-2 border-t border-neutral-800/60">
            <span>Scan results: {filteredList.length} coordinates found</span>
            <span className="flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              Chronological starts in 1942 (Captain America: TFA)
            </span>
          </div>
        </div>

        {/* Database List */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar mb-24">
          <AnimatePresence mode="popLayout">
            {filteredList.map((movie, index) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(10, index) * 0.05 }}
                className="bg-neutral-900/30 border border-neutral-800/80 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-neutral-700 hover:bg-neutral-900/10 transition-all duration-300"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono text-neutral-500 font-bold">{movie.releaseYear}</span>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: movie.accentColor }} />
                    <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
                      {movie.phase}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">
                      Chronology Order: #{movie.chronologicalOrder}
                    </span>
                  </div>
                  <h4 className="text-xl font-black uppercase text-white tracking-wide">
                    {movie.title}
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-1">{movie.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2 md:self-center">
                  {movie.infinityStoneInvolved && (
                    <span className="border border-amber-500/20 bg-amber-500/5 px-2.5 py-1 rounded-lg text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1">
                      <Star className="w-3 h-3 animate-spin-slow" />
                      {movie.infinityStoneInvolved.name} Stone
                    </span>
                  )}
                  <span className="border border-neutral-800 bg-neutral-950 px-2.5 py-1 rounded-lg text-[10px] font-mono text-neutral-300">
                    {movie.releaseDate}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Final Outro Collapse Sequence */}
        <div className="relative mt-24 flex flex-col items-center justify-center min-h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10" />

          <AnimatePresence mode="wait">
            {!isUniverseCollapsing ? (
              <motion.div
                key="collapse-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center max-w-xl space-y-6 relative z-20"
              >
                <h3 className="text-3xl font-black uppercase tracking-widest">
                  THE END OF TIMELINES
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Every star must expand, every reality must unify. Click below to collapse the Multiverse, assemble all timeline branches into the eternal Avengers emblem, and complete the legacy.
                </p>
                <button
                  onClick={handleCollapseClick}
                  id="collapse-timeline-finale-button"
                  className="px-8 py-3.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-mono text-xs uppercase tracking-[0.2em] shadow-[0_0_25px_rgba(240,19,30,0.4)] hover:shadow-[0_0_35px_rgba(240,19,30,0.6)] transition-all duration-300 hover:scale-105 focus:outline-none"
                >
                  Collapse Cosmic Timelines
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="collapse-cinematic"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="text-center space-y-8 relative z-20"
              >
                {/* Collapsing animation elements: Golden Avengers Crest forming */}
                <motion.div
                  initial={{ rotate: -180, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: [1, 1.2, 1], opacity: 1 }}
                  transition={{ duration: 2.5, ease: 'easeOut' }}
                  className="w-44 h-44 border-8 border-white rounded-full flex items-center justify-center mx-auto shadow-[0_0_60px_#fff]"
                >
                  <span className="text-white font-sans text-[130px] font-black italic tracking-tighter translate-x-1">
                    A
                  </span>
                </motion.div>

                <div className="space-y-3">
                  <motion.h2
                    initial={{ letterSpacing: '0.1em', opacity: 0 }}
                    animate={{ letterSpacing: '0.35em', opacity: 1 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="text-2xl md:text-5xl font-black text-white uppercase"
                  >
                    PART OF A BIGGER UNIVERSE
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 2.5 }}
                    className="text-neutral-400 font-mono text-xs uppercase tracking-[0.5em]"
                  >
                    The timeline completes. Earth-616 is secured.
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
