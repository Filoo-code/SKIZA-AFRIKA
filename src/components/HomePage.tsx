
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAudio } from '../contexts/AudioContext';
import SearchBar from './SearchBar';
import HeroSection from './home/HeroSection';
import FeaturedTracks from './home/FeaturedTracks';
import RecentlyAdded from './home/RecentlyAdded';
import PopularArtists from './home/PopularArtists';
import ExploreGenres from './home/ExploreGenres';
import ArtistSongsView from './home/ArtistSongsView';
import AllFeaturedTracks from './home/AllFeaturedTracks';
import EmptyState from './home/EmptyState';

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

interface Genre {
  id: string;
  name: string;
  description?: string;
}

interface Artist {
  id: string;
  name: string;
  listener_count: number;
}

const HomePage = () => {
  const [featuredTracks, setFeaturedTracks] = useState<Song[]>([]);
  const [recentlyAdded, setRecentlyAdded] = useState<Song[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [artistSongs, setArtistSongs] = useState<Song[]>([]);
  const [genreSongs, setGenreSongs] = useState<Song[]>([]);
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const { toast } = useToast();
  const { currentSong, isPlaying, playPause } = useAudio();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      
      const [songsResponse, genresResponse, artistsResponse] = await Promise.all([
        supabase.from('songs').select('*').order('created_at', { ascending: false }),
        supabase.from('genres').select('*').order('name'),
        supabase.from('artists').select('*').order('listener_count', { ascending: false })
      ]);

      if (songsResponse.data) {
        setFeaturedTracks(songsResponse.data);
        setRecentlyAdded(songsResponse.data.slice(0, 3));
      }

      if (genresResponse.data) {
        setGenres(genresResponse.data);
      }

      if (artistsResponse.data) {
        setArtists(artistsResponse.data);
      }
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

  const handlePlayPause = async (song: Song, songList?: Song[]) => {
    await playPause(song, songList || featuredTracks);
  };

  const handleArtistSelect = async (artistName: string) => {
    try {
      const { data, error } = await supabase
        .from('songs')
        .select('*')
        .eq('artist', artistName)
        .order('title');

      if (error) throw error;
      
      setSelectedArtist(artistName);
      setArtistSongs(data || []);
    } catch (error) {
      console.error('Error fetching artist songs:', error);
      toast({
        title: "Error",
        description: "Failed to load artist songs",
        variant: "destructive",
      });
    }
  };

  const handleGenreSelect = async (genreName: string) => {
    try {
      const { data, error } = await supabase
        .from('songs')
        .select('*')
        .eq('genre', genreName)
        .order('title');

      if (error) throw error;
      
      setSelectedGenre(genreName);
      setGenreSongs(data || []);
    } catch (error) {
      console.error('Error fetching genre songs:', error);
      toast({
        title: "Error",
        description: "Failed to load genre songs",
        variant: "destructive",
      });
    }
  };

  const handleStartListening = async () => {
    if (featuredTracks.length > 0) {
      // Get the most popular song (highest play count)
      const popularSong = featuredTracks.reduce((prev, current) => {
        return (current.play_count || 0) > (prev.play_count || 0) ? current : prev;
      });
      await handlePlayPause(popularSong, featuredTracks);
    } else {
      toast({
        title: "No Songs Available",
        description: "Please add some songs through the admin panel first.",
        variant: "destructive",
      });
    }
  };

  const isCurrentlyPlaying = (songId: string) => {
    return currentSong?.id === songId && isPlaying;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pb-32 pt-8 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (selectedArtist) {
    return (
      <ArtistSongsView
        artistName={selectedArtist}
        songs={artistSongs}
        onBack={() => setSelectedArtist(null)}
        onPlayPause={handlePlayPause}
        isCurrentlyPlaying={isCurrentlyPlaying}
      />
    );
  }

  if (selectedGenre) {
    return (
      <ArtistSongsView
        artistName={selectedGenre}
        songs={genreSongs}
        onBack={() => setSelectedGenre(null)}
        onPlayPause={handlePlayPause}
        isCurrentlyPlaying={isCurrentlyPlaying}
      />
    );
  }

  if (showAllFeatured) {
    return (
      <AllFeaturedTracks
        tracks={featuredTracks}
        onBack={() => setShowAllFeatured(false)}
        onPlayPause={handlePlayPause}
        isCurrentlyPlaying={isCurrentlyPlaying}
      />
    );
  }

  const hasContent = featuredTracks.length > 0 || recentlyAdded.length > 0 || genres.length > 0;

  return (
    <div className="min-h-screen pb-32 pt-8">
      {/* Search Button */}
      <div className="mx-4 mb-6">
        <button
          onClick={() => setShowSearch(true)}
          className="w-full glass-effect rounded-xl p-4 flex items-center space-x-3 hover:bg-white/10 transition-all"
        >
          <Search className="w-5 h-5 text-aurora-pink" />
          <span className="text-gray-400">Search songs, artists, genres...</span>
        </button>
      </div>

      <HeroSection onStartListening={handleStartListening} />

      <FeaturedTracks
        tracks={featuredTracks}
        onPlayPause={handlePlayPause}
        isCurrentlyPlaying={isCurrentlyPlaying}
        onViewAll={() => setShowAllFeatured(true)}
      />

      <RecentlyAdded
        tracks={recentlyAdded}
        onPlayPause={handlePlayPause}
        isCurrentlyPlaying={isCurrentlyPlaying}
      />

      <PopularArtists
        artists={artists}
        songs={featuredTracks}
        onArtistSelect={handleArtistSelect}
      />

      <ExploreGenres 
        genres={genres} 
        onGenreSelect={handleGenreSelect}
      />

      {!hasContent && <EmptyState />}

      {/* Search Modal */}
      {showSearch && (
        <SearchBar 
          onClose={() => setShowSearch(false)} 
          onArtistSelect={handleArtistSelect}
        />
      )}
    </div>
  );
};

export default HomePage;
