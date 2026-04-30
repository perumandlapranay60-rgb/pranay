/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'Cyber Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: '2',
    title: 'Midnight Grid',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: '3',
    title: 'Data Stream',
    artist: 'Neural Nexus',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=200&h=200',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
      if (audioRef.current.ended) {
        handleNext();
      }
    }
  };

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div id="music-player" className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-2xl shadow-cyan-500/10 w-full max-w-md">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
      />
      
      <div className="flex items-center gap-6">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-24 h-24 flex-shrink-0"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover rounded-xl shadow-lg ring-1 ring-white/10"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full"
            />
          )}
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-bold truncate text-lg uppercase tracking-tight">
            {currentTrack.title}
          </h3>
          <p className="text-cyan-400/70 text-sm font-medium tracking-wide">
            {currentTrack.artist}
          </p>
          
          <div className="mt-4 flex items-center gap-4">
            <button 
              onClick={handlePrev}
              className="text-white/60 hover:text-cyan-400 transition-colors"
              id="prev-track"
            >
              <SkipBack size={20} />
            </button>
            <button 
              onClick={handleTogglePlay}
              className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/40 hover:bg-cyan-400 transition-all hover:scale-105 active:scale-95"
              id="play-pause-track"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            </button>
            <button 
              onClick={handleNext}
              className="text-white/60 hover:text-cyan-400 transition-colors"
              id="next-track"
            >
              <SkipForward size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">
            {isPlaying ? 'Now Playing' : 'Paused'}
          </span>
          <div className="flex items-center gap-1 text-cyan-400">
            <Music size={10} />
            <span className="text-[10px] font-mono tracking-tighter">AI GEN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
