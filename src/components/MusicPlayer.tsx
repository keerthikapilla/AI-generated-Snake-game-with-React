import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Echo',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '3',
    title: 'Midnight Drive',
    artist: 'Retrowave Bot',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/midnight/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-black border-2 border-cyan p-4 shadow-[4px_4px_0px_#ff00ff]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="relative w-20 h-20 flex-shrink-0 border border-magenta">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentTrack.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover grayscale contrast-150"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            {isPlaying && (
              <div className="absolute inset-0 bg-cyan/10 animate-pulse pointer-events-none" />
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-cyan truncate tracking-tighter uppercase glitch-heavy" data-text={currentTrack.title}>
              {currentTrack.title}
            </h3>
            <p className="text-magenta font-mono text-[10px] uppercase tracking-[0.2em]">
              SOURCE: {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-cyan/20 pt-4">
          <button onClick={prevTrack} className="text-cyan hover:text-magenta transition-colors uppercase text-xs font-bold">
            [PREV]
          </button>
          <button
            onClick={togglePlay}
            className="px-6 py-1 bg-cyan text-black font-bold hover:bg-magenta transition-all uppercase text-sm"
          >
            {isPlaying ? 'HALT' : 'EXECUTE'}
          </button>
          <button onClick={nextTrack} className="text-cyan hover:text-magenta transition-colors uppercase text-xs font-bold">
            [NEXT]
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-2 w-full bg-cyan/10 border border-cyan/30 overflow-hidden">
          <motion.div
            className="h-full bg-magenta"
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
          />
        </div>
        <div className="mt-2 flex justify-between items-center text-[8px] font-mono uppercase text-cyan/40">
          <div className="flex items-center gap-1">
            <Volume2 size={10} />
            <span>SIGNAL_STRENGTH: OPTIMAL</span>
          </div>
          <div className="flex items-center gap-1">
            <Music size={10} />
            <span>ENCODING: AI_NEURAL</span>
          </div>
        </div>
      </div>
    </div>
  );
};
