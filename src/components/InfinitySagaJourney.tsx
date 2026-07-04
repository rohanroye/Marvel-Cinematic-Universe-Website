import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mcuMovies, Movie } from '../data/timelineData';
import { Sparkles, ArrowRight, ArrowLeft, Gem, Milestone, DollarSign } from 'lucide-react';

export const InfinitySagaJourney: React.FC = () => {
  const [activePhase, setActivePhase] = useState<'Phase One' | 'Phase Two' | 'Phase Three'>('Phase One');
  const [selectedMovie, setSelectedMovie] = useState<Movie>(mcuMovies[0]);

  const filteredMovies = mcuMovies
    .filter(m => m.phase === activePhase)
    .sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  return (
    <section id="infinity-saga-journey" className="relative py-24 px-6 md:px-12 bg-neutral-950 text-white min-h-screen flex flex-col justify-center overflow-hidden border-t border-neutral-900">
      
      {/* Background neon dust grids */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-black to-black opacity-90 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-[0.4em]">Section Two</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase mt-3 tracking-widest">
            INFINITY SAGA CHRONOLOGY
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Journey from the emergence of Iron Man, through the expansion of galaxies, to the ultimate climax of the Infinity War. Filter by Phase to explore timelines.
          </p>
        </div>

        {/* Phase Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {(['Phase One', 'Phase Two', 'Phase Three'] as const).map(phase => (
            <button
              key={phase}
              onClick={() => {
                setActivePhase(phase);
                // Set default selected movie in new phase
                const defaultMovie = mcuMovies.find(m => m.phase === phase);
                if (defaultMovie) setSelectedMovie(defaultMovie);
              }}
              id={`phase-tab-${phase.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 border focus:outline-none ${
                activePhase === phase
                  ? 'bg-amber-500 border-amber-400 text-neutral-950 shadow-[0_0_15px_rgba(234,179,8,0.4)] font-bold'
                  : 'bg-neutral-900/50 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>

        {/* Interactive Cards Horizontal Scrolling & Details Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Horizontal Movie cards - Span 5 Columns */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block mb-1">
              Select Chronicle ({filteredMovies.length} Events)
            </span>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredMovies.map(movie => {
                const isSelected = selectedMovie.id === movie.id;
                
                return (
                  <button
                    key={movie.id}
                    onClick={() => handleMovieSelect(movie)}
                    id={`movie-card-button-${movie.id}`}
                    className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between group focus:outline-none ${
                      isSelected
                        ? 'bg-neutral-900 border-white shadow-[0_4px_20px_rgba(255,255,255,0.05)] scale-[1.01]'
                        : 'bg-neutral-900/40 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/20'
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-neutral-500">{movie.releaseYear}</span>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: movie.accentColor }} />
                        <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                          Order: #{movie.chronologicalOrder}
                        </span>
                      </div>
                      <h4 className="text-lg font-black uppercase text-white tracking-wide mt-1.5 group-hover:text-amber-400 transition-colors duration-200">
                        {movie.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-3">
                      {movie.infinityStoneInvolved && (
                        <Gem
                          className="w-4 h-4 animate-pulse"
                          style={{ color: movie.accentColor }}
                        />
                      )}
                      <ArrowRight className={`w-4 h-4 text-neutral-500 group-hover:text-white transition-all duration-300 ${
                        isSelected ? 'translate-x-1 text-white' : ''
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side: Showcase Terminal - Span 7 Columns */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMovie.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-neutral-900/80 border border-neutral-800 rounded-3xl p-8 backdrop-blur shadow-2xl relative overflow-hidden"
              >
                {/* Decorative scanning neon line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: selectedMovie.accentColor }}
                />

                {/* Cosmic glowing backing circle */}
                <div
                  className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[90px] opacity-40 transition-all duration-500"
                  style={{ backgroundColor: selectedMovie.accentColor }}
                />

                {/* Subtitle data row */}
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 flex items-center gap-2">
                    <Milestone className="w-3.5 h-3.5" style={{ color: selectedMovie.accentColor }} />
                    {selectedMovie.phase} Timeline Event
                  </span>
                  <span className="bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono text-neutral-400 rounded uppercase tracking-wider">
                    Released: {selectedMovie.releaseDate}
                  </span>
                </div>

                {/* Movie Title */}
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-white">
                  {selectedMovie.title}
                </h3>

                {/* Chronology labels */}
                <div className="flex flex-wrap gap-2 mt-3 mb-6">
                  <span className="bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-[11px] font-mono text-neutral-300">
                    Release Year: {selectedMovie.releaseYear}
                  </span>
                  {selectedMovie.boxOffice && (
                    <span className="bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      Box Office: {selectedMovie.boxOffice}
                    </span>
                  )}
                </div>

                {/* Movie Summary */}
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-6">
                  {selectedMovie.summary}
                </p>

                {/* Key Events Checklist */}
                <div className="space-y-4 mb-6">
                  <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider block">
                    Critical Nexus Events:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedMovie.keyEvents.map((evt, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-neutral-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: selectedMovie.accentColor }} />
                        <span>{evt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Characters Introduced */}
                <div className="mb-6">
                  <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider block mb-2">
                    Key Characters & Allies:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedMovie.charactersIntroduced.map(char => (
                      <span
                        key={char}
                        className="bg-white/5 border border-white/10 hover:border-neutral-500 transition-colors duration-200 px-3 py-1 rounded-lg text-xs text-neutral-300"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Infinity Stone highlight inside movie */}
                {selectedMovie.infinityStoneInvolved && (
                  <div
                    className="p-4 rounded-2xl border flex flex-col md:flex-row gap-4 items-start md:items-center mt-6"
                    style={{
                      borderColor: selectedMovie.accentColor + '40',
                      backgroundColor: selectedMovie.accentColor + '08',
                    }}
                  >
                    <div
                      className="w-10 h-12 rounded flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_currentColor]"
                      style={{
                        color: selectedMovie.accentColor,
                        backgroundColor: selectedMovie.accentColor + '30',
                        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      }}
                    >
                      <Gem className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: selectedMovie.accentColor }}>
                        SINGULARITY UNLOCKED: {selectedMovie.infinityStoneInvolved.name} Stone
                      </span>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        <strong>Container:</strong> {selectedMovie.infinityStoneInvolved.item} — {selectedMovie.infinityStoneInvolved.description}
                      </p>
                    </div>
                  </div>
                )}

                {/* Epic Quote */}
                {selectedMovie.epicQuote && (
                  <div className="mt-6 pt-6 border-t border-neutral-800">
                    <blockquote className="italic text-sm text-neutral-300 border-l-2 pl-4" style={{ borderColor: selectedMovie.accentColor }}>
                      "{selectedMovie.epicQuote.text}"
                    </blockquote>
                    <cite className="block text-right text-xs font-mono text-neutral-500 uppercase mt-2">
                      — {selectedMovie.epicQuote.speaker}
                    </cite>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
