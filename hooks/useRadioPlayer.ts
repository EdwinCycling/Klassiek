import { useState, useRef, useEffect, useCallback } from 'react';
import { Station } from '../config/stations';

interface UseRadioPlayerReturn {
  isPlaying: boolean;
  currentStationId: string | null;
  isLoading: boolean;
  error: string | null;
  volume: number;
  playStation: (station: Station) => void;
  togglePlay: () => void;
  pause: () => void;
  setVolume: (volume: number) => void;
}

export const useRadioPlayer = (): UseRadioPlayerReturn => {
  const [currentStationId, setCurrentStationId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.8); // Default 80%
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Audio object once
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'none';
      audioRef.current.volume = volume;
      // Removed crossOrigin="anonymous" because many radio streams do not support CORS
      // and this causes "No supported source found" errors on perfectly valid streams.
      
      // Event listeners for state management
      audioRef.current.addEventListener('waiting', () => setIsLoading(true));
      audioRef.current.addEventListener('playing', () => {
        setIsLoading(false);
        setIsPlaying(true);
        setError(null);
      });
      audioRef.current.addEventListener('pause', () => setIsPlaying(false));
      audioRef.current.addEventListener('error', (e) => {
        const target = e.target as HTMLAudioElement;
        const currentSrc = target.src;

        // Only report error if we were actually trying to play a real station
        // and not just resetting the player (which sets src to empty or the base URL)
        if (currentSrc && currentSrc !== window.location.href && currentSrc !== window.location.href + '/') {
            setIsLoading(false);
            setIsPlaying(false);
            
            const errorCode = target.error ? target.error.code : 0;
            const errorMessage = target.error ? target.error.message : "Onbekende fout";

            console.error("Audio Error Detail:", {
                code: errorCode,
                message: errorMessage,
                src: currentSrc,
                event: e
            });
            
            let displayMessage = "Kan station niet afspelen. Controleer uw verbinding.";
            
            // 4 = MEDIA_ERR_SRC_NOT_SUPPORTED
            if (errorCode === 4) {
                 if (currentSrc.startsWith('http://')) {
                     displayMessage = "Onbeveiligde verbinding (HTTP) geblokkeerd door browser.";
                 } else {
                     displayMessage = "Station onbereikbaar of formaat niet ondersteund.";
                 }
            } 
            // 2 = MEDIA_ERR_NETWORK
            else if (errorCode === 2) {
                 displayMessage = "Netwerkfout bij het laden van de stream.";
            }
            // 3 = MEDIA_ERR_DECODE
            else if (errorCode === 3) {
                 displayMessage = "Fout bij het decoderen van de audio.";
            }

            setError(displayMessage);
        }
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Sync volume when state changes
  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }, []);

  const playStation = useCallback(async (station: Station) => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      // If clicking the same station that is currently playing
      if (currentStationId === station.id) {
        if (isPlaying) {
          audio.pause();
        } else {
          setIsLoading(true);
          await audio.play();
        }
        return;
      }

      // New station
      setIsLoading(true);
      setError(null);
      setCurrentStationId(station.id);
      
      // Stop current and set new source
      audio.pause();
      audio.src = station.url;
      audio.load(); // Reset buffer
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          // AbortError is expected when switching stations quickly (the previous play is aborted)
          if (err.name === 'AbortError') {
            console.log('Playback aborted (fast switching)');
            return;
          }
          // NotSupportedError often happens if format is wrong or stream is down
          if (err.name === 'NotSupportedError') {
             console.error("Stream format not supported or stream empty.");
             setIsLoading(false);
             setIsPlaying(false);
             setError("Stream niet ondersteund door browser.");
             return;
          }
          
          console.error("Play error:", err);
          setIsLoading(false);
          setIsPlaying(false);
          setError("Kon de stream niet starten.");
        });
      }
    } catch (err) {
      console.error("Unexpected play error:", err);
      setIsLoading(false);
      setIsPlaying(false);
      setError("Er ging iets mis bij het starten.");
    }
  }, [currentStationId, isPlaying]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentStationId) return;

    if (isPlaying) {
      audio.pause();
    } else {
      setIsLoading(true);
      try {
        await audio.play();
      } catch (err) {
        console.error(err);
        setError("Hervatten mislukt.");
      }
    }
  }, [currentStationId, isPlaying]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (audio && isPlaying) {
      audio.pause();
    }
  }, [isPlaying]);

  return {
    isPlaying,
    currentStationId,
    isLoading,
    error,
    volume,
    playStation,
    togglePlay,
    pause,
    setVolume
  };
};