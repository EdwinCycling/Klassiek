import React from 'react';
import { getCountryCode } from '../utils/flags';
import { Disc } from 'lucide-react';

interface CountryFilterProps {
  countries: string[];
  selectedCountry: string | null;
  onSelectCountry: (country: string | null) => void;
}

export const CountryFilter: React.FC<CountryFilterProps> = ({ countries, selectedCountry, onSelectCountry }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
      <button
        onClick={() => onSelectCountry(null)}
        className={`
          h-10 px-5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300
          ${selectedCountry === null 
            ? 'bg-charcoal-800 dark:bg-cream-100 text-cream-50 dark:text-charcoal-900 shadow-md scale-105' 
            : 'bg-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}
        `}
      >
        Alles
      </button>

      {/* Spotify Filter Button */}
      <button
        onClick={() => onSelectCountry('Spotify')}
        className={`
          h-10 px-4 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2
          ${selectedCountry === 'Spotify'
            ? 'bg-green-500 text-white shadow-md scale-105 border-transparent' 
            : 'bg-transparent text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 border border-transparent'}
        `}
      >
        <Disc size={16} />
        Spotify
      </button>
      
      {countries.map(country => {
        const code = getCountryCode(country);
        const isSelected = selectedCountry === country;
        
        return (
          <button
            key={country}
            onClick={() => onSelectCountry(country)}
            className={`
              w-10 h-10 flex items-center justify-center rounded-full text-xs font-bold transition-all duration-300
              ${isSelected 
                ? 'bg-transparent border-2 border-gold-500 text-gold-600 dark:text-gold-400 scale-110 shadow-sm' 
                : 'bg-transparent border border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}
            `}
            title={country}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
};