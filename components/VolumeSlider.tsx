import React from 'react';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';

interface VolumeSliderProps {
  volume: number;
  setVolume: (v: number) => void;
}

export const VolumeSlider: React.FC<VolumeSliderProps> = ({ volume, setVolume }) => {
  const Icon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div className="flex items-center gap-2 sm:gap-3 ml-4 sm:ml-8 group">
      <button 
        onClick={() => setVolume(volume === 0 ? 0.5 : 0)}
        className="text-gold-600 dark:text-gold-400 hover:text-gold-800 dark:hover:text-gold-300 transition-colors focus:outline-none"
        title={volume === 0 ? "Geluid aanzetten" : "Dempen"}
      >
        <Icon size={20} className="stroke-2" />
      </button>
      
      <div className="relative w-20 sm:w-28 h-1.5 bg-gray-200 dark:bg-charcoal-700 rounded-full cursor-pointer flex-shrink-0">
        {/* Invisible Input Overlay for interaction */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          aria-label="Volume"
        />
        
        {/* Visual Fill */}
        <div 
          className="absolute left-0 top-0 h-full bg-gold-500 rounded-full transition-all duration-100 group-hover:bg-gold-400"
          style={{ width: `${volume * 100}%` }}
        />
        
        {/* Thumb Handle */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-charcoal-800 border-2 border-gold-500 rounded-full shadow-sm pointer-events-none transition-transform duration-200"
          style={{ left: `${volume * 100}%`, transform: 'translate(-50%, -50%)' }}
        />
      </div>
    </div>
  );
};