import { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAudio } from '../contexts/AudioContext';

interface Genre {
  id: string;
  name: string;
  description?: string;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  duration?: number;
  play_count?: number;
}

const BrowsePage = () => {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { currentSong, isPlaying, playPause } = useAudio();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedGenre) {
      const filtered = songs.filter(song => song.genre === selectedGenre);
      setFilteredSongs(filtered);
    }
  }, [selectedGenre, songs]);

  const fetchData = async () => {
    try {
      const [genresResponse, songsResponse] = await Promise.all([
        supabase.from('genres').select('*').order('name'),
        supabase.from('songs').select('*').order('created_at', { ascending: false })
      ]);

      if (genresResponse.data) setGenres(genresResponse.data);
      if (songsResponse.data) setSongs(songsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = async (song: Song) => {
    await playPause(song, filteredSongs);
  };

  const isCurrentlyPlaying = (songId: string) => {
    return currentSong?.id === songId && isPlaying;
  };

  const getGenreTrackCount = (genreName: string) => {
    return songs.filter(song => song.genre === genreName).length;
  };

  const handleGenreClick = (genreName: string) => {
    setSelectedGenre(genreName);
  };

  const handleBackToGenres = () => {
    setSelectedGenre(null);
    setFilteredSongs([]);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pb-32 pt-8 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (selectedGenre) {
    return (
      <div className="min-h-screen pb-32 pt-8">
        <div className="mx-4">
          <div className="text-center mb-8">
            <button
              onClick={handleBackToGenres}
              className="mb-4 text-aurora-pink hover:text-aurora-purple transition-colors"
            >
              ← Back to Genres
            </button>
            <h1 className="text-4xl font-black mb-4">
              <span className="afro-text-gradient">{selectedGenre.toUpperCase()}</span>
            </h1>
            <p className="text-gray-300">{filteredSongs.length} songs available</p>
          </div>

          <div className="space-y-4">
            {filteredSongs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">No songs available in this genre yet.</p>
              </div>
            ) : (
              filteredSongs.map((song) => (
                <div key={song.id} className="glass-effect rounded-xl p-4 flex items-center space-x-4 hover:bg-white/10 transition-all duration-300">
                  <button 
                    className="w-10 h-10 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg flex items-center justify-center hover:scale-105 transition-transform"
                    onClick={() => handlePlayPause(song)}
                  >
                    {isCurrentlyPlaying(song.id) ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{song.title}</h3>
                    <p className="text-aurora-pink text-sm">{song.artist}</p>
                    <p className="text-gray-400 text-xs">
                      {song.play_count || 0} plays • {song.duration && `${Math.floor(song.duration / 60)}:${(song.duration % 60).toString().padStart(2, '0')}`}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 pt-8">
      <div className="mx-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4">
            <span className="afro-text-gradient">BROWSE MUSIC</span>
          </h1>
          <p className="text-gray-300">Explore Africa's diverse musical landscape</p>
        </div>

        {/* Genres Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">By Genre</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {genres.map((genre) => {
              const trackCount = getGenreTrackCount(genre.name);
              const colors = [
                'from-orange-500 to-red-500',
                'from-blue-500 to-purple-500',
                'from-green-500 to-teal-500',
                'from-yellow-500 to-orange-500',
                'from-purple-500 to-pink-500',
                'from-indigo-500 to-blue-500'
              ];
              const colorClass = colors[genres.indexOf(genre) % colors.length];

              return (
                <div 
                  key={genre.id} 
                  className="genre-card group cursor-pointer"
                  onClick={() => handleGenreClick(genre.name)}
                >
                  <div className={`h-32 bg-gradient-to-br ${colorClass} rounded-xl mb-4 relative overflow-hidden flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-black/30"></div>
                    <div className="relative z-10 text-center">
                      <h3 className="text-white font-bold text-xl mb-1">{genre.name}</h3>
                      <p className="text-white/80 text-sm">{trackCount} tracks</p>
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play size={28} className="text-white" />
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">{genre.description || 'Explore this genre'}</p>
                  <button className="text-aurora-pink hover:text-aurora-purple text-sm font-medium transition-colors">
                    Explore {genre.name} →
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Popular Artists */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Popular Artists</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Burna Boy', 'Wizkid', 'Davido', 'Tiwa Savage',
              'Master KG', 'Cassper Nyovest', 'Diamond Platnumz', 'Sauti Sol'
            ].map((artist) => (
              <div key={artist} className="genre-card cursor-pointer group text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{artist.charAt(0)}</span>
                </div>
                <h3 className="text-white font-medium text-sm">{artist}</h3>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                  <Play size={14} className="text-aurora-pink mx-auto" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default BrowsePage;
