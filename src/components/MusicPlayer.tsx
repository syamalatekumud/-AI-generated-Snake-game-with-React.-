import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Cyber Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '2',
    title: 'Midnight Drive',
    artist: 'Retro Wave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/drive/400/400',
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Future Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/horizon/400/400',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full max-w-md bg-black border-2 border-[#f0f] p-6 shadow-[0_0_20px_rgba(255,0,255,0.3)] relative">
      <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-[#0ff]" />
      <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-[#0ff]" />

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center gap-6">
        <div className="relative group">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-24 h-24 bg-[#111] border-2 border-[#f0f] overflow-hidden"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className={`w-full h-full object-cover grayscale contrast-150 transition-all duration-100 ${isPlaying ? 'animate-glitch-skew' : ''}`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
            <div className="absolute -bottom-2 -right-2 bg-[#0ff] p-1 shadow-lg">
              <Music size={12} className="text-black" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-black text-[#0ff] truncate uppercase tracking-tighter drop-shadow-[2px_2px_0_#f0f]">{currentTrack.title}</h3>
          <p className="text-[#f0f] text-[10px] uppercase tracking-[0.3em] opacity-80">_ARTIST: {currentTrack.artist}</p>
          
          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-2 bg-[#111] border border-[#333] overflow-hidden">
              <motion.div 
                className="h-full bg-[#0ff]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={skipBack}
            className="p-2 text-[#0ff] hover:bg-[#0ff] hover:text-black transition-colors border border-[#0ff]/30"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-[#f0f] text-black hover:bg-[#fff] transition-all border-b-4 border-r-4 border-[#0ff] active:translate-x-1 active:translate-y-1 active:border-0"
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={skipForward}
            className="p-2 text-[#0ff] hover:bg-[#0ff] hover:text-black transition-colors border border-[#0ff]/30"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-[#0ff]/40">
          <Volume2 size={16} />
          <div className="w-20 h-1 bg-[#111] border border-[#333]">
            <div className="w-2/3 h-full bg-[#f0f]" />
          </div>
        </div>
      </div>
    </div>
  );
};
