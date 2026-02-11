import React, { useState, useEffect } from 'react';
import { Play, Pause, Loader2, Music } from 'lucide-react';
import { Station } from '../config/stations';
import { getFlag } from '../utils/flags';

interface StationCardProps {
  station: Station;
  isActive: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  onPlay: (station: Station) => void;
  compact?: boolean;
}

export const StationCard: React.FC<StationCardProps> = ({
  station,
  isActive,
  isPlaying,
  isLoading,
  onPlay,
  compact = false
}) => {
  const isBuffering = isActive && isLoading;
  const isPlayingNow = isActive && isPlaying && !isLoading;
  
  const [imgSrc, setImgSrc] = useState(station.image);
  const [hasError, setHasError] = useState(false);
  
  // Reset image when station prop changes
  useEffect(() => {
    setImgSrc(station.image);
    setHasError(false);
  }, [station.image]);

  const handleImageError = () => {
    if (!hasError) {
      setHasError(true);
      // Fallback: Abstract Dark Gold Texture
      // We use a completely abstract image so if multiple stations fail, 
      // they just look like they have a nice background pattern, not a duplicate photo.
      setImgSrc('https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?w=800&auto=format&fit=crop');
    }
  };

  return (
    <div
      onClick={() => onPlay(station)}
      className={`
        group relative overflow-hidden rounded-xl border border-transparent 
        transition-all duration-300 ease-out cursor-pointer
        bg-white dark:bg-charcoal-800
        hover:shadow-xl hover:-translate-y-1
        ${isActive ? 'ring-2 ring-gold-400 shadow-md' : 'shadow-sm hover:border-gold-400/30'}
        ${compact ? 'flex items-center p-2 gap-3 h-20' : 'flex flex-col h-full aspect-[4/5] sm:aspect-auto'}
      `}
    >
      {/* Background Image Overlay (Subtle) for Large cards */}
      {!compact && (
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 opacity-0 group-hover:opacity-10 dark:opacity-0 dark:group-hover:opacity-20`}
          style={{ backgroundImage: `url(${imgSrc})` }}
        />
      )}
      
      {/* Active Indicator Pulse */}
      {isActive && (
        <div className="absolute inset-0 bg-gold-400/5 pointer-events-none animate-pulse" />
      )}

      {/* Image / Icon Section */}
      <div className={`relative z-10 flex-shrink-0 ${compact ? 'w-16 h-16' : 'h-32 w-full'}`}>
         {compact ? (
           <div className="w-full h-full rounded-lg overflow-hidden relative shadow-sm bg-gray-200 dark:bg-charcoal-900 flex items-center justify-center">
             <img 
              src={imgSrc} 
              alt={station.name} 
              crossOrigin="anonymous"
              onError={handleImageError}
              className="w-full h-full object-cover" 
            />
             
             {/* Always visible overlay in compact/MRU mode */}
             <div className={`absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center`}>
                {isBuffering ? (
                  <Loader2 className="animate-spin text-white" size={20} />
                ) : isPlayingNow ? (
                  <div className="bg-gold-500 rounded-full p-1.5 shadow-lg scale-110">
                     <Pause className="text-white fill-current" size={12} />
                  </div>
                ) : (
                  <div className="bg-black/30 rounded-full p-1.5 group-hover:bg-gold-500 transition-colors">
                    <Play className="text-white fill-current ml-0.5" size={12} />
                  </div>
                )}
             </div>
           </div>
         ) : (
           <div className="w-full h-full overflow-hidden relative bg-gray-200 dark:bg-charcoal-900 flex items-center justify-center">
             <img 
             src={imgSrc} 
             alt={station.name} 
             crossOrigin="anonymous"
             onError={handleImageError}
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />

             {/* Country Flag Overlay (Top Right) */}
             <div className="absolute top-2 right-2 bg-white/90 dark:bg-charcoal-900/90 backdrop-blur px-2 py-0.5 rounded-full text-sm shadow-sm z-20">
                {getFlag(station.country)}
             </div>
             
             {/* Overlay for Play Button on Large Card */}
             <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-black/40' : 'bg-black/0 group-hover:bg-black/30'}`}>
                <div className={`
                  transform transition-all duration-300 rounded-full bg-gold-500 text-white shadow-xl flex items-center justify-center
                  ${isActive ? 'opacity-100 scale-100 w-12 h-12' : 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 w-10 h-10'}
                `}>
                  {isBuffering ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : isPlayingNow ? (
                    <Pause className="fill-current" size={20} />
                  ) : (
                    <Play className="fill-current ml-1" size={20} />
                  )}
                </div>
             </div>
           </div>
         )}
      </div>

      {/* Info Section */}
      <div className={`relative z-10 flex flex-col justify-center ${compact ? 'flex-grow min-w-0' : 'p-4 flex-grow'}`}>
        <h3 className={`font-serif font-bold text-gray-900 dark:text-gray-100 leading-tight group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors truncate ${compact ? 'text-sm' : 'text-base mb-1'}`}>
          {station.name}
        </h3>
        
        {compact ? (
           <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400 font-sans uppercase tracking-wider">
             <span>{getFlag(station.country)}</span>
             <span className="truncate">{station.country}</span>
           </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className={`font-sans text-gray-500 dark:text-gray-400 uppercase tracking-wider text-[10px]`}>
              {station.country}
            </span>
          </div>
        )}
        
        {/* Equalizer Visual (Fake) if playing */}
        {isPlayingNow && !compact && (
          <div className="mt-auto pt-3 flex gap-1 h-3 items-end opacity-80">
            <div className="w-0.5 bg-gold-400 animate-[bounce_0.8s_infinite] h-2"></div>
            <div className="w-0.5 bg-gold-400 animate-[bounce_1.2s_infinite] h-full"></div>
            <div className="w-0.5 bg-gold-400 animate-[bounce_0.6s_infinite] h-1.5"></div>
            <div className="w-0.5 bg-gold-400 animate-[bounce_1.0s_infinite] h-2.5"></div>
          </div>
        )}
      </div>
    </div>
  );
};