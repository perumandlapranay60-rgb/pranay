/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Github, Music, Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-600/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-slate-400/[0.02] blur-[150px] rounded-full" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col items-center min-h-screen">
        
        {/* Header */}
        <header className="w-full flex flex-col items-center mb-16">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 border border-slate-800 rounded-full mb-6"
          >
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Experimental Arcade v1.0</span>
          </motion.div>
          
          <div className="text-center">
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.8] mb-4"
            >
              Neon <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">Beats</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-sm md:text-base font-medium max-w-md mx-auto"
            >
              Survive the digital grid. Experience the sonic synesthesia of AI-generated synthesis. 
            </motion.p>
          </div>
        </header>

        {/* Layout Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl">
          
          {/* Left Column - Meta / Stats / Info */}
          <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-6">
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl"
            >
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <Music size={12} /> Sound System
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Adaptive audio processing ensures every beat matches your movement. 
                Spatial synthesis enabled.
              </p>
            </motion.div>

            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl"
            >
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <Gamepad2 size={12} /> Arcade Logic
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500">ENGINE</span>
                  <span className="text-cyan-400 font-mono tracking-tighter">REACT-SPA</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500">SYNC RATE</span>
                  <span className="text-cyan-400 font-mono tracking-tighter">60HZ</span>
                </div>
                <div className="flex justify-between text-[11px]">
                   <span className="text-slate-500">STATUS</span>
                   <span className="flex items-center gap-1.5 text-green-400">
                     <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                     ONLINE
                   </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center Column - Game */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <SnakeGame />
            </motion.div>
          </div>

          {/* Right Column - Music Player */}
          <div className="lg:col-span-3 order-3 flex flex-col gap-6">
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="w-full flex justify-center lg:justify-start"
            >
              <MusicPlayer />
            </motion.div>
            
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl mt-auto"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                   <Github size={20} />
                </div>
                <div>
                   <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-100 italic">SYSTEM SOURCE</h4>
                   <p className="text-[10px] text-slate-500 tracking-tight">GITHUB.COM/PRANAY/NEON-BEATS</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-tighter opacity-50">
                Created for the digital frontier. Built with precision and neon.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Footer Rail */}
        <footer className="mt-24 w-full flex flex-col items-center gap-4 opacity-30 hover:opacity-100 transition-opacity duration-700">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
          <p className="text-[10px] tracking-[0.5em] font-bold text-slate-500 uppercase">
            © 2026 DIGITAL SOUL ARCADE // NO RIGHTS RESERVED
          </p>
        </footer>
      </div>
    </div>
  );
}

