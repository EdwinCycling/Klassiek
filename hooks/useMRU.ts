import { useState, useEffect, useCallback } from 'react';
import { Station } from '../config/stations';

const STORAGE_KEY = 'klassiek_portaal_mru_v2'; // Versioned key to prevent stale data conflicts
const MAX_ITEMS = 4;

export const useMRU = () => {
  const [recentStations, setRecentStations] = useState<Station[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Validate that items have essential props
          const valid = parsed.filter(item => item && item.id && item.name);
          setRecentStations(valid);
        }
      }
    } catch (e) {
      console.error("Failed to parse MRU stations", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to local storage whenever state changes (if loaded)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentStations));
    }
  }, [recentStations, isLoaded]);

  const addToRecent = useCallback((station: Station) => {
    setRecentStations((prev) => {
      // Remove if exists to move it to the front
      const filtered = prev.filter((s) => s.id !== station.id);
      const updated = [station, ...filtered].slice(0, MAX_ITEMS);
      return updated;
    });
  }, []);

  return { recentStations, addToRecent };
};