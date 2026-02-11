export interface Playlist {
  id: string;
  name: string;
  description: string;
  spotifyEmbedId: string; // The ID part of the spotify URL
  image: string;
}

export const PLAYLISTS: Playlist[] = [
  {
    id: 'sp-1',
    name: 'Classical Essentials',
    description: 'De absolute meesterwerken uit de klassieke muziekgeschiedenis.',
    spotifyEmbedId: 'playlist/37i9dQZF1DWWEJlAGA9gs0',
    image: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'sp-2',
    name: 'Dark Academia Classical',
    description: 'Melancholische en diepzinnige werken voor focus en studie.',
    spotifyEmbedId: 'playlist/37i9dQZF1DX17GkScaAek7',
    image: 'https://images.pexels.com/photos/2096622/pexels-photo-2096622.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'sp-3',
    name: 'Baroque Classics',
    description: 'Vivaldi, Bach en Händel. De pracht van de barok.',
    spotifyEmbedId: 'playlist/37i9dQZF1DWV0gynK7G6pD',
    image: 'https://images.unsplash.com/photo-1554232456-8727aae0cfa4?w=800&auto=format&fit=crop'
  },
  {
    id: 'sp-4',
    name: 'Calm Classical',
    description: 'Ontspannende piano- en orkestwerken om tot rust te komen.',
    spotifyEmbedId: 'playlist/37i9dQZF1DWVFeEut75IAL',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&auto=format&fit=crop'
  },
  // Nieuwe toevoegingen
  {
    id: 'sp-5',
    name: 'Pianomuziek voor de Ziel',
    description: 'Rustgevende en emotionele pianoklanken voor momenten van bezinning.',
    spotifyEmbedId: 'playlist/6jMCpOBtseRh7Pv0nCnm31',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&auto=format&fit=crop'
  },
  {
    id: 'sp-6',
    name: 'Peaceful Piano',
    description: 'De ultieme collectie voor rust en kalmte, gecureerd door Spotify.',
    spotifyEmbedId: 'playlist/37i9dQZF1DX4sWSpwq3LiO',
    image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=800&auto=format&fit=crop'
  },
  {
    id: 'sp-7',
    name: 'Klassiek voor de Nacht',
    description: 'Zachte melodieën om heerlijk bij in slaap te vallen.',
    spotifyEmbedId: 'playlist/2PCg3yDs1HAG1mRs3DLImG',
    image: 'https://images.unsplash.com/photo-1505322022379-7c3353ee6291?w=800&auto=format&fit=crop'
  },
  {
    id: 'sp-8',
    name: 'Focus & Studie',
    description: 'Verhoog je concentratie met deze klassieke achtergrondmuziek.',
    spotifyEmbedId: 'playlist/0Qxcw5GLq2XOAqZuMJnHPd',
    image: 'https://images.pexels.com/photos/3758105/pexels-photo-3758105.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'sp-9',
    name: 'Achtergrond Piano',
    description: 'Subtiele sfeermuziek voor tijdens het lezen of werken.',
    spotifyEmbedId: 'playlist/5HHZRoZQ1Kjhvfn2QITLKx',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop'
  }
];