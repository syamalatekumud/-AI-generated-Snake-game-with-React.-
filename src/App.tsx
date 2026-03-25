import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Music, Terminal } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000] text-[#0ff] font-mono selection:bg-[#f0f]/30 overflow-hidden relative">
      <div className="noise-bg" />
      <div className="crt-overlay" />
      <div className="scanline" />

      <main className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center gap-12">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center relative"
        >
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[#f0f] opacity-50 animate-pulse">
            <Terminal size={14} />
            <span className="text-[10px] uppercase tracking-[0.5em]">System.Initialize()</span>
          </div>

          <h1 
            className="text-7xl md:text-[14rem] font-black tracking-tighter uppercase leading-none glitch-text"
            data-text="SNAKE"
          >
            SNAKE
          </h1>
          
          <div className="mt-8 flex items-center justify-center gap-12">
            <div className="flex flex-col items-center gap-3 group cursor-crosshair">
              <div className="p-4 bg-[#0ff]/5 border border-[#0ff]/20 hover:bg-[#0ff]/20 hover:border-[#0ff]/50 transition-all duration-100 animate-glitch-skew">
                <Gamepad2 className="text-[#0ff] w-8 h-8" />
              </div>
              <span className="text-[9px] uppercase tracking-[0.4em] text-[#0ff]/40 group-hover:text-[#0ff]">Protocol.Input</span>
            </div>
            
            <div className="w-px h-12 bg-[#f0f]/20" />
            
            <div className="flex flex-col items-center gap-3 group cursor-crosshair">
              <div className="p-4 bg-[#f0f]/5 border border-[#f0f]/20 hover:bg-[#f0f]/20 hover:border-[#f0f]/50 transition-all duration-100 animate-glitch-skew">
                <Music className="text-[#f0f] w-8 h-8" />
              </div>
              <span className="text-[9px] uppercase tracking-[0.4em] text-[#f0f]/40 group-hover:text-[#f0f]">Protocol.Audio</span>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="order-2 lg:order-1 border-l-2 border-[#f0f]/30 pl-8"
          >
            <MusicPlayer />
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="order-1 lg:order-2 border-2 border-[#0ff]/30 p-2 bg-[#0ff]/5"
          >
            <SnakeGame />
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="hidden xl:flex flex-col gap-6 w-64 order-3 border-r-2 border-[#f0f]/30 pr-8 text-right"
          >
            <div className="p-6 bg-[#f0f]/5 border border-[#f0f]/10">
              <h4 className="text-[10px] uppercase tracking-widest text-[#f0f] mb-4">_Manual.txt</h4>
              <ul className="space-y-3 text-[10px] text-[#0ff]/60">
                <li>[UP] : Y-INC</li>
                <li>[DOWN] : Y-DEC</li>
                <li>[LEFT] : X-DEC</li>
                <li>[RIGHT] : X-INC</li>
                <li>[SPACE] : INTERRUPT</li>
              </ul>
            </div>

            <div className="p-6 bg-[#0ff]/5 border border-[#0ff]/10">
              <p className="text-[9px] text-[#0ff]/40 italic leading-relaxed">
                "DATA CONSUMPTION IS MANDATORY. ELONGATION IS THE ONLY OBJECTIVE. DO NOT DISCONNECT."
              </p>
            </div>
          </motion.div>
        </div>

        <footer className="mt-auto pt-12 text-[#f0f]/30 text-[9px] uppercase tracking-[0.5em] animate-pulse">
          TERMINAL_SESSION_0x25A7 // AI_STUDIO_CORE
        </footer>
      </main>
    </div>
  );
}
