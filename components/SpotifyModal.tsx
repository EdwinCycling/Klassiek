import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Playlist } from '../config/playlists';

interface SpotifyModalProps {
  playlist: Playlist | null;
  onClose: () => void;
}

export const SpotifyModal: React.FC<SpotifyModalProps> = ({ playlist, onClose }) => {
  // Lock body scroll when modal is active
  useEffect(() => {
    if (playlist) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    // Cleanup when component unmounts or playlist closes
    return () => {
      document.body.style.overflow = '';
    };
  }, [playlist]);

  if (!playlist) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-charcoal-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-charcoal-700 transform transition-all scale-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-charcoal-800 bg-gray-50 dark:bg-charcoal-800">
          <div className="flex items-center gap-3">
             <img src="https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_Green.png" alt="Spotify" className="h-6" />
             <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 border-l border-gray-300 dark:border-gray-600 pl-3">
               Afspeellijst
             </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-charcoal-700 transition-colors text-gray-500 dark:text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Iframe Container */}
        <div className="w-full aspect-video sm:aspect-auto sm:h-[400px] bg-black">
          <iframe 
            style={{ borderRadius: '0px' }}
            src={`https://open.spotify.com/embed/${playlist.spotifyEmbedId}?utm_source=generator&theme=0`} 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            allowFullScreen 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
            title={playlist.name}
          ></iframe>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 dark:bg-charcoal-800 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <span>Huidige selectie: <strong className="text-gray-900 dark:text-gray-200">{playlist.name}</strong></span>
          <a 
            href={`https://open.spotify.com/${playlist.spotifyEmbedId}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-green-500 transition-colors"
          >
            Open in App <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
};