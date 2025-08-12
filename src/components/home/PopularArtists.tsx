
import { Play } from 'lucide-react';

interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  duration?: number;
  created_at: string;
  play_count?: number;
}

interface Artist {
  id: string;
  name: string;
  listener_count: number;
}

interface PopularArtistsProps {
  artists: Artist[];
  songs: Song[];
  onArtistSelect: (artistName: string) => void;
}

const PopularArtists = ({ artists, songs, onArtistSelect }: PopularArtistsProps) => {
  // Only show artists that have actual songs uploaded
  const artistsWithSongs = artists.filter(artist => 
    songs.some(song => song.artist === artist.name)
  );

  if (artistsWithSongs.length === 0) return null;

  // Create a map of unique artists with their combined listener counts and cover photos
  const uniqueArtists = artistsWithSongs.reduce((acc, artist) => {
    const existingArtist = acc.find(a => a.name === artist.name);
    if (existingArtist) {
      existingArtist.listener_count += artist.listener_count;
    } else {
      // Find the first song by this artist to get the cover photo
      const artistSong = songs.find(song => song.artist === artist.name);
      acc.push({
        ...artist,
        cover_url: artistSong?.cover_url
      });
    }
    return acc;
  }, [] as (Artist & { cover_url?: string })[]);

  // Sort by listener count and take top 8
  const topArtists = uniqueArtists
    .sort((a, b) => b.listener_count - a.listener_count)
    .slice(0, 8);

  return (
    <section className="mx-4 mb-12">
      <h2 className="text-2xl font-bold text-white mb-6">Popular Artists</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {topArtists.map((artist) => (
          <div 
            key={artist.id} 
            className="genre-card cursor-pointer group text-center"
            onClick={() => onArtistSelect(artist.name)}
          >
            <div className="w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden">
              {artist.cover_url ? (
                <img 
                  src={artist.cover_url} 
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xs">{artist.name.charAt(0)}</span>
                </div>
              )}
            </div>
            <h3 className="text-white font-medium text-sm mb-1">{artist.name}</h3>
            <p className="text-gray-400 text-xs">{artist.listener_count} listeners</p>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-2">
              <Play size={12} className="text-aurora-pink mx-auto" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularArtists;
