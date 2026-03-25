/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Radio, Cpu } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative flex flex-col items-center justify-center p-4 font-pixel crt-flicker">
      {/* Glitch Overlays */}
      <div className="screen-tear" />
      <div className="static-noise" />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-12 text-center relative z-10"
      >
        <div className="flex items-center justify-center gap-4 mb-2">
          <Terminal className="text-magenta" size={32} />
          <h1 
            className="text-6xl font-black tracking-widest uppercase text-cyan glitch-heavy"
            data-text="SYSTEM_SNAKE.EXE"
          >
            SYSTEM_SNAKE.EXE
          </h1>
          <Activity className="text-magenta" size={32} />
        </div>
        <p className="text-magenta font-mono text-sm uppercase tracking-[0.5em] animate-pulse">
          [ STATUS: UNSTABLE // PROTOCOL: GLITCH ]
        </p>
      </motion.header>

      <main className="flex flex-col lg:flex-row items-start justify-center gap-8 relative z-10 w-full max-w-7xl">
        {/* Left Panel: Data Logs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col gap-4 w-full lg:w-64"
        >
          <div className="glitch-border bg-black p-4">
            <div className="flex items-center gap-2 mb-2 border-b border-cyan/30 pb-1">
              <Cpu size={14} className="text-magenta" />
              <span className="text-xs text-cyan uppercase tracking-tighter">Memory_Bank.01</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-magenta/60 uppercase">Peak_Data:</span>
              <span className="text-3xl font-bold text-cyan tracking-tighter">{highScore.toString().padStart(6, '0')}</span>
            </div>
          </div>

          <div className="glitch-border bg-black p-4">
            <div className="flex items-center gap-2 mb-2 border-b border-cyan/30 pb-1">
              <Activity size={14} className="text-magenta" />
              <span className="text-xs text-cyan uppercase tracking-tighter">Live_Stream.02</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-magenta/60 uppercase">Current_Bit:</span>
              <span className="text-3xl font-bold text-cyan tracking-tighter">{score.toString().padStart(6, '0')}</span>
            </div>
          </div>

          <div className="glitch-border bg-black p-4 mt-4">
            <h4 className="text-xs text-magenta uppercase mb-2 border-b border-magenta/30 pb-1">Input_Map</h4>
            <div className="space-y-1 text-[10px] text-cyan/60 uppercase">
              <div className="flex justify-between"><span>NAV_UP</span><span>[UP_ARR]</span></div>
              <div className="flex justify-between"><span>NAV_DN</span><span>[DN_ARR]</span></div>
              <div className="flex justify-between"><span>NAV_LT</span><span>[LT_ARR]</span></div>
              <div className="flex justify-between"><span>NAV_RT</span><span>[RT_ARR]</span></div>
            </div>
          </div>
        </motion.div>

        {/* Center: The Void */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative p-1 bg-magenta"
        >
          <div className="bg-black p-2">
            <SnakeGame 
              onScoreChange={handleScoreChange} 
              isGameOver={isGameOver}
              setIsGameOver={setIsGameOver}
            />
          </div>
          
          {/* Decorative Glitch Bits */}
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan animate-ping" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-magenta animate-bounce" />
        </motion.div>

        {/* Right Panel: Frequency Modulator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full lg:w-80"
        >
          <div className="flex items-center gap-2 mb-4 px-2">
            <Radio className="text-magenta animate-pulse" size={18} />
            <span className="text-xs text-cyan uppercase tracking-[0.2em]">Freq_Modulator.v3</span>
          </div>
          
          <div className="p-1 bg-cyan">
            <div className="bg-black">
              <MusicPlayer />
            </div>
          </div>

          <div className="mt-8 glitch-border bg-black p-4 border-magenta">
            <p className="text-[10px] text-magenta leading-tight">
              WARNING: SYSTEM INTEGRITY AT 42%. AUDIO BUFFER OVERFLOW DETECTED. DO NOT ATTEMPT TO DISCONNECT.
            </p>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-16 text-center relative z-10"
      >
        <div className="text-cyan/30 text-[10px] uppercase tracking-[1em] mb-2">
          [ MACHINE_ID: 0x764755848259 ]
        </div>
        <div className="h-px w-64 bg-magenta/20 mx-auto" />
      </motion.footer>
    </div>
  );
}
