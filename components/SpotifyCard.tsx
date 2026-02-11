import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Playlist } from '../config/playlists';

interface SpotifyCardProps {
  playlist: Playlist;
  onOpen: (playlist: Playlist) => void;
}

export const SpotifyCard: React.FC<SpotifyCardProps> = ({ playlist, onOpen }) => {
  const [imgSrc, setImgSrc] = useState(playlist.image);

  return (
    <div
      onClick={() => onOpen(playlist)}
      className="
        group relative overflow-hidden rounded-xl cursor-pointer
        bg-white dark:bg-charcoal-800
        transition-all duration-300 ease-out
        hover:shadow-xl hover:-translate-y-1
        flex flex-col h-full
        border border-transparent hover:border-green-500/30
      "
    >
      {/* Image Section */}
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={imgSrc}
          alt={playlist.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
          onError={() => setImgSrc('https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&auto=format&fit=crop')}
        />
        
        {/* Brand Badge */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur px-2 py-0.5 rounded-full flex items-center gap-1 z-20">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-[10px] font-bold text-white tracking-wide">SPOTIFY</span>
        </div>

        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-green-500 text-white p-3 rounded-full shadow-lg">
            <Play size={20} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-serif font-bold text-gray-900 dark:text-gray-100 text-lg leading-tight mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
          {playlist.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {playlist.description}
        </p>
      </div>
    </div>
  );
};