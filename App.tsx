import React, { useState, useMemo } from 'react';
import { Music, Radio, Disc } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { useRadioPlayer } from './hooks/useRadioPlayer';
import { useMRU } from './hooks/useMRU';
import { STATIONS } from './config/stations';
import { PLAYLISTS, Playlist } from './config/playlists';
import { ThemeToggle } from './components/ThemeToggle';
import { StationCard } from './components/StationCard';
import { SpotifyCard } from './components/SpotifyCard';
import { SpotifyModal } from './components/SpotifyModal';
import { VolumeSlider } from './components/VolumeSlider';
import { CountryFilter } from './components/CountryFilter';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, currentStationId, isLoading, error, playStation, pause, volume, setVolume } = useRadioPlayer();
  const { recentStations, addToRecent } = useMRU();
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  
  // Spotify State
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);

  const handlePlayStation = (station: typeof STATIONS[0]) => {
    // If we were playing a station, MRU adds it
    addToRecent(station);
    playStation(station);
  };

  const handleOpenPlaylist = (playlist: Playlist) => {
    // Pause radio if playing to avoid audio clash
    if (isPlaying) {
      pause();
    }
    setSelectedPlaylist(playlist);
  };

  // Extract unique countries and Sort: Nederland first, then alphabetical
  const countries = useMemo(() => {
    const uniqueCountries = Array.from(new Set(STATIONS.map(s => s.country)));
    return uniqueCountries.sort((a, b) => {
      if (a === 'Nederland') return -1;
      if (b === 'Nederland') return 1;
      return a.localeCompare(b);
    });
  }, []);

  // Filter stations logic
  const filteredStations = useMemo(() => {
    if (!selectedCountry) return STATIONS;
    if (selectedCountry === 'Spotify') return []; // Hide radio stations when Spotify is selected
    return STATIONS.filter(s => s.country === selectedCountry);
  }, [selectedCountry]);

  // View logic
  const showSpotify = selectedCountry === null || selectedCountry === 'Spotify';
  const showRadio = filteredStations.length > 0;

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-gold-200 dark:selection:bg-gold-900/30 bg-cream-50 dark:bg-charcoal-900 transition-colors duration-500">
      
      {/* Spotify Modal Overlay */}
      <SpotifyModal 
        playlist={selectedPlaylist} 
        onClose={() => setSelectedPlaylist(null)} 
      />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-cream-50/90 dark:bg-charcoal-900/90 border-b border-gray-200 dark:border-charcoal-800 transition-colors duration-500">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            
            {/* Left Side: Logo + Title + Volume */}
            <div className="flex items-center">
              {/* Logo & Title Group */}
              <div className="flex items-center gap-3">
                <div className="bg-gold-500 text-white p-2 rounded-lg shadow-md hidden xs:block">
                  <Music size={24} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col">
                  <h1 className="font-serif text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-50 tracking-tight whitespace-nowrap">
                    Klassiek Portaal
                  </h1>
                  <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] text-gold-600 dark:text-gold-400 font-bold hidden sm:block">
                    Premium Radio
                  </span>
                </div>
              </div>

              {/* Volume Slider - Now here in the header */}
              <VolumeSlider volume={volume} setVolume={setVolume} />
            </div>

            {/* Right Side: Controls */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-xs font-bold text-gold-600 dark:text-gold-400 border border-gold-200 dark:border-charcoal-700 px-3 py-1.5 rounded-full">
                <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                {isPlaying ? 'LIVE' : 'KLAAR'}
              </div>
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 w-full pl-4 xl:pl-28">
        
        {/* Error Notification */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm flex items-center justify-between animate-in fade-in slide-in-from-top-4">
            <span>{error}</span>
          </div>
        )}

        {/* Recently Listened Section (MRU) - Not sticky, scrolls away */}
        {recentStations.length > 0 && (
          <section className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center gap-2 mb-6 border-b border-gray-200 dark:border-charcoal-800 pb-2">
              <Radio size={18} className="text-gold-500" />
              <h2 className="font-serif text-xl text-gray-900 dark:text-gray-100">
                Laatst Beluisterd
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentStations.map((station) => (
                <StationCard
                  key={`recent-${station.id}`}
                  station={station}
                  isActive={currentStationId === station.id}
                  isPlaying={isPlaying}
                  isLoading={isLoading}
                  onPlay={handlePlayStation}
                  compact={true}
                />
              ))}
            </div>
          </section>
        )}

        {/* Filters and Grids */}
        <div className="pb-16">
          {/* Sticky Filter Header */}
          <div className="sticky top-20 z-40 bg-cream-50/95 dark:bg-charcoal-900/95 backdrop-blur border-b border-gray-200/50 dark:border-charcoal-800/50 py-4 mb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-12 lg:px-12 transition-all duration-500">
             <div className="w-full overflow-x-auto pb-1 no-scrollbar">
                <CountryFilter 
                  countries={countries}
                  selectedCountry={selectedCountry}
                  onSelectCountry={setSelectedCountry}
                />
             </div>
          </div>

          {/* Radio Grid */}
          {showRadio && (
            <section className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                {filteredStations.map((station) => (
                  <StationCard
                    key={station.id}
                    station={station}
                    isActive={currentStationId === station.id}
                    isPlaying={isPlaying}
                    isLoading={isLoading}
                    onPlay={handlePlayStation}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Spotify Grid */}
          {showSpotify && (
            <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 mt-12">
              <div className="flex items-center gap-2 mb-6 border-b border-gray-200 dark:border-charcoal-800 pb-2">
                <Disc size={18} className="text-green-500" />
                <h2 className="font-serif text-xl text-gray-900 dark:text-gray-100">
                  Spotify Collecties
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {PLAYLISTS.map((playlist) => (
                  <SpotifyCard 
                    key={playlist.id} 
                    playlist={playlist} 
                    onOpen={handleOpenPlaylist} 
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-charcoal-800 bg-white dark:bg-charcoal-900 mt-auto">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 py-8 pl-4 xl:pl-28">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 font-serif italic">
              "Muziek is de stilte tussen de noten." — Claude Debussy
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-600">
              © {new Date().getFullYear()} Klassiek Portaal. Gemaakt voor muziekliefhebbers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;