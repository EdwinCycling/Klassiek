export const getFlag = (country: string): string => {
  const map: Record<string, string> = {
    'Nederland': '🇳🇱',
    'Verenigd Koninkrijk': '🇬🇧',
    'Italië': '🇮🇹',
    'Duitsland': '🇩🇪',
    'Verenigde Staten': '🇺🇸',
    'Zwitserland': '🇨🇭',
    'Schotland': '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
    'Australië': '🇦🇺',
    'Frankrijk': '🇫🇷',
    'Spanje': '🇪🇸',
    'België': '🇧🇪',
    'Oostenrijk': '🇦🇹',
    'Tsjechië': '🇨🇿',
    'Ierland': '🇮🇪',
    'Denemarken': '🇩🇰',
    'Zweden': '🇸🇪',
    'Estland': '🇪🇪',
    'Roemenië': '🇷🇴',
    'Griekenland': '🇬🇷'
  };
  return map[country] || '🌍';
};

export const getCountryCode = (country: string): string => {
  const map: Record<string, string> = {
    'Nederland': 'NL',
    'Verenigd Koninkrijk': 'GB',
    'Italië': 'IT',
    'Duitsland': 'DE',
    'Verenigde Staten': 'US',
    'Zwitserland': 'CH',
    'Schotland': 'GB',
    'Australië': 'AU',
    'Frankrijk': 'FR',
    'Spanje': 'ES',
    'België': 'BE',
    'Oostenrijk': 'AT',
    'Tsjechië': 'CZ',
    'Ierland': 'IE',
    'Denemarken': 'DK',
    'Zweden': 'SE',
    'Estland': 'EE',
    'Roemenië': 'RO',
    'Griekenland': 'GR'
  };
  return map[country] || country.substring(0, 2).toUpperCase();
};