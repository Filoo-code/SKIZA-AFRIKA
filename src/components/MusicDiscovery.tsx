import { useState, useEffect } from 'react';
import { Search, Play, Pause, User, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAudio } from '../contexts/AudioContext';
import { useToast } from '@/hooks/use-toast';

interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  play_count?: number;
}

interface Artist {
  id: string;
  name: string;
  listener_count: number;
}

interface MusicDiscoveryProps {
  onProceedToSignup: () => void;
}

const MusicDiscovery = ({ onProceedToSignup }: MusicDiscoveryProps) => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { playPause, currentSong, isPlaying } = useAudio();
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredArtists(artists.slice(0, 12));
      setFilteredSongs(songs.slice(0, 8));
    } else {
      const lowerSearchTerm = searchTerm.toLowerCase();
      
      const filteredArtistsList = artists.filter(artist =>
        artist.name.toLowerCase().includes(lowerSearchTerm)
      );
      setFilteredArtists(filteredArtistsList.slice(0, 12));

      const filteredSongsList = songs.filter(song =>
        song.title.toLowerCase().includes(lowerSearchTerm) ||
        song.artist.toLowerCase().includes(lowerSearchTerm) ||
        song.genre.toLowerCase().includes(lowerSearchTerm)
      );
      setFilteredSongs(filteredSongsList.slice(0, 8));
    }
  }, [searchTerm, artists, songs]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      
      const [songsResponse, artistsResponse] = await Promise.all([
        supabase.from('songs').select('*').order('play_count', { ascending: false }),
        supabase.from('artists').select('*').order('listener_count', { ascending: false })
      ]);

      if (songsResponse.data) setSongs(songsResponse.data);
      if (artistsResponse.data) setArtists(artistsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSongPlay = async (song: Song) => {
    await playPause(song, songs);
  };

  const isCurrentlyPlaying = (songId: string) => {
    return currentSong?.id === songId && isPlaying;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <div className="text-slate-800 dark:text-slate-200 text-xl animate-pulse">Loading music...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-slate-800 dark:text-white mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              SKIZA AFRIKA
            </span>
          </h1>
          <p className="text-xl text-blue-600 dark:text-blue-400 mb-4">Global Music, African Soul</p>
          <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto">
            Born from African musical heritage, now home to sounds from every corner of the world. 
            Discover global rhythms with the heart of Africa.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500" size={20} />
            <input
              type="text"
              placeholder="Search artists, songs, or genres..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/80 dark:bg-slate-800/80 border border-blue-200 dark:border-slate-600 rounded-xl text-slate-800 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 backdrop-blur-sm transition-colors"
            />
          </div>
        </div>

        {/* Popular Artists */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <User className="text-blue-500" size={24} />
            Popular Artists
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredArtists.map((artist) => {
              const artistSong = songs.find(song => song.artist === artist.name);
              
              return (
                <div
                  key={artist.id}
                  className="cursor-pointer p-4 rounded-xl transition-all hover:scale-105 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-slate-700/80 border border-slate-200/50 dark:border-slate-600/50"
                >
                  <div className="w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden">
                    {artistSong?.cover_url ? (
                      <img 
                        src={artistSong.cover_url} 
                        alt={artist.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xs">{artist.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-slate-800 dark:text-white font-medium text-sm text-center mb-1">{artist.name}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs text-center">{artist.listener_count} listeners</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Songs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Featured Tracks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSongs.map((song) => (
              <div key={song.id} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 hover:bg-white/80 dark:hover:bg-slate-700/80 transition-all border border-slate-200/50 dark:border-slate-600/50">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleSongPlay(song)}
                    className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                  >
                    {isCurrentlyPlaying(song.id) ? (
                      <Pause size={16} className="text-white" />
                    ) : (
                      <Play size={16} className="text-white ml-1" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <h3 className="text-slate-800 dark:text-white font-medium">{song.title}</h3>
                    <p className="text-blue-600 dark:text-blue-400 text-sm">{song.artist}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">{song.play_count || 0} plays • {song.genre}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={onProceedToSignup}
            className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl text-white font-bold text-lg hover:scale-105 transition-all shadow-lg flex items-center gap-3 mx-auto"
          >
            <span>Enter Skiza Afrika</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-3">
            Start your global music journey
          </p>
        </div>
      </div>
    </div>
  );
};

export default MusicDiscovery;
