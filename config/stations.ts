export interface Station {
  id: string;
  name: string;
  country: string;
  url: string;
  image: string;
}

export const STATIONS: Station[] = [
  // --- NEDERLAND ---
  {
    id: 'nl-1',
    name: 'NPO Klassiek',
    country: 'Nederland',
    url: 'https://icecast.omroep.nl/radio4-bb-mp3',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&auto=format&fit=crop' // Amsterdam/Music
  },
  {
    id: 'nl-2',
    name: 'Concertzender',
    country: 'Nederland',
    url: 'https://streams.greenhost.nl:8006/live',
    image: 'https://images.pexels.com/photos/27572151/pexels-photo-27572151.jpeg?auto=compress&cs=tinysrgb&w=800' // Utrecht (Dom Tower style or general NL) -> Modern Architecture
  },
  {
    id: 'nl-3',
    name: 'Classicnl',
    country: 'Nederland',
    url: 'https://stream.classic.nl/classicnl.mp3',
    image: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?w=800&auto=format&fit=crop' // Dutch Tulips
  },

  // --- ITALIË ---
  {
    id: 'it-1',
    name: 'Venice Classic Radio',
    country: 'Italië',
    url: 'https://stream.veniceclassicradio.eu:8001/vcr1',
    image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=800&auto=format&fit=crop'
  },
  {
    id: 'it-2',
    name: 'Rai Radio 3 Classica',
    country: 'Italië',
    url: 'https://icestreaming.rai.it/5.mp3',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop' // Rome
  },

  // --- ZWITSERLAND ---
  {
    id: 'ch-1',
    name: 'Radio Swiss Classic',
    country: 'Zwitserland',
    url: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&auto=format&fit=crop' // Swiss Alps
  },
  {
    id: 'ch-2',
    name: '1.FM - Otto\'s Classical',
    country: 'Zwitserland',
    url: 'https://strm112.1.fm/classical_mobile_mp3',
    image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=800&auto=format&fit=crop' // Geneva/Zurich
  },
  {
    id: 'ch-3',
    name: '1.FM - Otto\'s Baroque',
    country: 'Zwitserland',
    url: 'https://strm112.1.fm/baroque_mobile_mp3',
    image: 'https://images.pexels.com/photos/32091175/pexels-photo-32091175.jpeg?auto=compress&cs=tinysrgb&w=800' // Baroque Architecture
  },
  {
    id: 'ch-4',
    name: '1.FM - Opera House',
    country: 'Zwitserland',
    url: 'https://strm112.1.fm/opera_mobile_mp3',
    image: 'https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?w=800&auto=format&fit=crop' // Opera
  },

  // --- VERENIGDE STATEN ---
  {
    id: 'us-1',
    name: 'KUSC Classical (LA)',
    country: 'Verenigde Staten',
    url: 'https://kusc-ice.streamguys1.com/kusc-128.mp3',
    image: 'https://images.unsplash.com/photo-1534190239940-9ba8944ea261?w=800&auto=format&fit=crop' // Los Angeles
  },
  {
    id: 'us-2',
    name: 'WQXR 105.9 (NY)',
    country: 'Verenigde Staten',
    url: 'https://stream.wqxr.org/wqxr',
    image: 'https://images.pexels.com/photos/5480836/pexels-photo-5480836.jpeg?auto=compress&cs=tinysrgb&w=800' // New York
  },
  {
    id: 'us-3',
    name: 'WCPE Classical',
    country: 'Verenigde Staten',
    url: 'https://theclassicalstation.org/streams/wcpe.mp3',
    image: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'us-4',
    name: 'Whisperings: Solo Piano',
    country: 'Verenigde Staten',
    url: 'https://pianosolo.streamguys1.com/live',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&auto=format&fit=crop' // Piano
  },
  {
    id: 'us-6',
    name: 'All Classical Portland',
    country: 'Verenigde Staten',
    url: 'https://allclassical.streamguys1.com/ac-mp3',
    image: 'https://images.unsplash.com/photo-1440589473619-3cde28941638?w=800&auto=format&fit=crop'
  },
  {
    id: 'us-7',
    name: 'WCRB Boston',
    country: 'Verenigde Staten',
    url: 'https://wgbh.streamguys1.com/wcrb-mp3',
    image: 'https://images.unsplash.com/photo-1506097425191-7ad538b29cef?w=800&auto=format&fit=crop'
  },
  // --- DUITSLAND ---
  {
    id: 'de-1',
    name: 'Klassik Radio',
    country: 'Duitsland',
    url: 'https://stream.klassikradio.de/klassikradio/simulcast/mp3/192/stream.klassikradio.de',
    image: 'https://images.unsplash.com/photo-1560930950-5cc20e80e392?w=800&auto=format&fit=crop' // Berlin
  },
  {
    id: 'de-2',
    name: 'BR-Klassik',
    country: 'Duitsland',
    url: 'https://dispatcher.rndfnk.com/br/brklassik/live/mp3/high',
    image: 'https://images.pexels.com/photos/4213371/pexels-photo-4213371.jpeg?auto=compress&cs=tinysrgb&w=800' // Munich
  },
  {
    id: 'de-3',
    name: 'Classical 102',
    country: 'Duitsland',
    url: 'https://live.streams.klassikradio.de/classical102/stream/mp3',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop'
  },
  {
    id: 'de-4',
    name: 'WDR 3',
    country: 'Duitsland',
    url: 'https://wdr-wdr3-live.icecastssl.wdr.de/wdr/wdr3/live/mp3/128/stream.mp3',
    image: 'https://images.pexels.com/photos/18071362/pexels-photo-18071362.jpeg?auto=compress&cs=tinysrgb&w=800' // Cologne
  },
  // --- FRANKRIJK ---
  {
    id: 'fr-1',
    name: 'Radio Classique',
    country: 'Frankrijk',
    url: 'https://radioclassique.ice.infomaniak.ch/radioclassique-high.mp3',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop' // Paris
  },
  {
    id: 'fr-2',
    name: 'France Musique',
    country: 'Frankrijk',
    url: 'https://icecast.radiofrance.fr/francemusique-midfi.mp3',
    image: 'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?w=800&auto=format&fit=crop' // France/Vineyard
  },
  // --- VERENIGD KONINKRIJK & IERLAND ---
  {
    id: 'uk-1',
    name: 'Classic FM UK',
    country: 'Verenigd Koninkrijk',
    url: 'https://media-ice.musicradio.com/ClassicFMMP3',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&auto=format&fit=crop' // London
  },
  {
    id: 'ie-1',
    name: 'RTÉ Lyric FM',
    country: 'Ierland',
    url: 'https://icecast2.rte.ie/lyric',
    image: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&auto=format&fit=crop' // Ierland
  },
  // --- BELGIË ---
  {
    id: 'be-1',
    name: 'Klara',
    country: 'België',
    url: 'https://icecast.vrtcdn.be/klara-high.mp3',
    image: 'https://images.pexels.com/photos/14968257/pexels-photo-14968257.jpeg?auto=compress&cs=tinysrgb&w=800' // Belgium
  },
  {
    id: 'be-2',
    name: 'Musiq3',
    country: 'België',
    url: 'https://radios.rtbf.be/musiq3-128.mp3',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&auto=format&fit=crop' // Music
  },
  {
    id: 'be-3',
    name: 'Klara Continuo',
    country: 'België',
    url: 'https://icecast.vrtcdn.be/klaracontinuo-high.mp3',
    image: 'https://images.pexels.com/photos/20595735/pexels-photo-20595735.jpeg?auto=compress&cs=tinysrgb&w=800' // Ghent/Bruges
  },
  // --- OOSTENRIJK ---
  {
    id: 'at-1',
    name: 'Radio Klassik Stephansdom',
    country: 'Oostenrijk',
    url: 'https://live.radioklassik.at/klassik',
    image: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&auto=format&fit=crop'
  },
  {
    id: 'at-2',
    name: 'Ö1 (ORF)',
    country: 'Oostenrijk',
    url: 'https://orf-live.ors-shoutcast.at/oe1-q2a',
    image: 'https://images.unsplash.com/photo-1540544660406-6a69dacb2804?w=800&auto=format&fit=crop' // Opera House
  },
  // --- ESTLAND ---
  {
    id: 'ee-1',
    name: 'Klassikaraadio',
    country: 'Estland',
    url: 'https://klassikaraadio.err.ee/klassikaraadio.mp3',
    image: 'https://images.pexels.com/photos/18555115/pexels-photo-18555115.jpeg?auto=compress&cs=tinysrgb&w=800' // Tallinn
  },
  // --- AUSTRALIË ---
  {
    id: 'au-1',
    name: 'ABC Classic',
    country: 'Australië',
    url: 'https://abc.t80.hu/abcclassic.mp3',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&auto=format&fit=crop'
  },
  // --- SPANJE ---
  {
    id: 'es-1',
    name: 'Catalunya Música',
    country: 'Spanje',
    url: 'https://shoutcast.ccma.cat/ccma/catalunyamusica_mp3_128',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop'
  },
  // --- ZWEDEN ---
  {
    id: 'se-1',
    name: 'Sveriges Radio P2',
    country: 'Zweden',
    url: 'https://sverigesradio.se/topsy/direkt/srapi/163.mp3',
    image: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=800&auto=format&fit=crop' // Stockholm
  }
];
