import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '0x01',
    title: 'DATA_STREAM_01',
    artist: 'NEURAL_LINK',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/glitch1/300/300',
  },
  {
    id: '0x02',
    title: 'VOID_PROTOCOL',
    artist: 'QUANTUM_ERR',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/glitch2/300/300',
  },
  {
    id: '0x03',
    title: 'SYNTH_OVERRIDE',
    artist: 'BINARY_SOUL',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/glitch3/300/300',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleNext}
      />
      
      <div className="space-y-4">
        <div className="relative overflow-hidden border-2 border-glitch-magenta p-1 bg-black">
          <motion.div 
            key={currentTrack.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square relative"
          >
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title}
              className="w-full h-full object-cover filter grayscale sepia saturate-200 hue-rotate-180 brightness-75 contrast-150 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-glitch-magenta/10 mix-blend-screen" />
            <div className="absolute top-0 left-0 w-full h-[2px] bg-glitch-cyan animate-scanline opacity-30" />
            
            {isPlaying && (
              <div className="absolute top-2 right-2 px-2 py-1 bg-glitch-magenta text-black text-[8px] font-black uppercase tracking-tighter animate-flicker">
                SYNC_STATUS::BROADCASTING
              </div>
            )}
          </motion.div>
        </div>

        <div className="space-y-0.5 border-l-4 border-glitch-magenta pl-3">
          <h2 className="text-xl font-black text-glitch-magenta tracking-tighter uppercase glitch-text">
            {currentTrack.title}
          </h2>
          <p className="text-glitch-cyan/60 text-[10px] uppercase tracking-[0.3em]">
            PROD_UNIT::{currentTrack.artist}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border border-glitch-magenta/30 bg-glitch-magenta/5 p-2">
            <button 
              onClick={handlePrev}
              className="p-2 text-glitch-magenta hover:bg-glitch-magenta hover:text-black transition-all"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button 
              onClick={togglePlay}
              className="px-6 py-2 bg-glitch-magenta text-black font-black uppercase text-xs hover:bg-glitch-cyan transition-all glitch-text"
            >
              {isPlaying ? 'SIG::HALT' : 'SIG::EXEC'}
            </button>

            <button 
              onClick={handleNext}
              className="p-2 text-glitch-magenta hover:bg-glitch-magenta hover:text-black transition-all"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4 border-t border-glitch-magenta/20 pt-4">
            <span className="text-[8px] text-glitch-magenta/40 font-bold uppercase tracking-widest">AMP_LVL</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1 bg-glitch-magenta/20 appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
