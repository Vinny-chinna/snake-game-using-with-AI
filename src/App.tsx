/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { Terminal, Activity, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <main className="min-h-screen bg-black relative flex flex-col font-mono selection:bg-glitch-magenta selection:text-black">
      {/* Background Overlays */}
      <div className="crt-overlay" />
      <div className="scanline" />
      <div className="noise" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Main Header */}
      <header className="relative z-10 p-4 border-b-4 border-glitch-cyan bg-black flex justify-between items-center pixel-border mb-8">
        <div className="flex items-center gap-4">
          <Terminal className="text-glitch-magenta w-8 h-8 animate-pulse" />
          <div>
            <h1 className="text-3xl font-bold tracking-tighter uppercase glitch-text text-glitch-cyan leading-none">
              NEON_CORE.v3
            </h1>
            <p className="text-[10px] text-glitch-magenta/60 tracking-[0.4em] uppercase mt-1">STATUS: STABLE // EXEC: SNAKE_PROCESS</p>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-[10px] text-glitch-cyan/40">SYSTEM_UPTIME: 99.98%</span>
            <span className="text-[10px] text-glitch-cyan/40">MEMORY_ALLOC: 0x8F22</span>
          </div>
          <div className="h-10 w-1 bg-glitch-magenta" />
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-4 h-4 bg-glitch-cyan animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        </div>
      </header>

      {/* Content Area */}
      <div className="relative z-10 container mx-auto px-4 flex-1 flex flex-col lg:flex-row gap-8 items-start justify-center pb-12">
        
        {/* Game Module */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 w-full bg-black border-4 border-glitch-cyan p-4 relative"
        >
          <div className="absolute -top-3 left-6 px-2 bg-black text-glitch-cyan text-xs font-bold uppercase tracking-widest border border-glitch-cyan flex items-center gap-2">
            <Zap className="w-3 h-3 text-glitch-magenta" />
            MODULE::EXEC_SNAKE
          </div>
          <p className="text-[10px] text-glitch-cyan/40 mb-4 font-bold border-b border-glitch-cyan/20 pb-2">
            CORE_TEMP: 42°C // FRM_RATE: 60FPS // PKT_LOSS: 0%
          </p>
          <div className="flex justify-center">
            <SnakeGame />
          </div>
        </motion.section>

        {/* Music Module */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full lg:w-96 flex flex-col gap-8"
        >
          <div className="bg-black border-4 border-glitch-magenta p-4 relative pt-8">
            <div className="absolute -top-3 left-6 px-2 bg-black text-glitch-magenta text-xs font-bold uppercase tracking-widest border border-glitch-magenta flex items-center gap-2">
              <Activity className="w-3 h-3 text-glitch-cyan" />
              STREAM::AUDIO_SYNC
            </div>
            <MusicPlayer />
          </div>

          <div className="bg-black border-4 border-glitch-cyan p-4 grid grid-cols-1 gap-4 font-bold text-[10px] uppercase tracking-widest">
            <div className="flex justify-between items-center border-b border-glitch-cyan/20 pb-2">
              <span className="text-glitch-cyan/40">USER_IDENT</span>
              <span className="text-glitch-cyan">CHOWDARY_L_R</span>
            </div>
            <div className="flex justify-between items-center border-b border-glitch-cyan/20 pb-2 text-glitch-magenta">
              <span>AUTH_TOKEN</span>
              <span>[VALIDATED]</span>
            </div>
            <div className="text-center pt-2">
              <span className="text-glitch-cyan/20 animate-pulse">{" >>> SCANNING_FOR_INTERFERENCE <<< "}</span>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Footer Status Bar */}
      <footer className="relative z-10 p-2 bg-glitch-magenta text-black flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
        <div className="flex gap-4 items-center">
          <span className="bg-black text-glitch-magenta px-2 py-0.5">LOCATION</span>
          <span>NEO-TOKYO.CORE.SUBLEVEL.9</span>
          <span className="opacity-40">||</span>
          <span>RELAY: ACTIVE</span>
        </div>
        <div className="flex items-center gap-2">
          <span>{new Date().toISOString()}</span>
          <div className="w-2 h-2 bg-black animate-ping" />
        </div>
      </footer>
    </main>
  );
}
