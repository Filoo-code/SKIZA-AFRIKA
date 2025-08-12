
import { useState, useEffect } from 'react';
import { Search, X, Play, Pause, User } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAudio } from '../contexts/AudioContext';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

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

interface Artist {
  id: string;
  name: string;
  listener_count: number;
}

interface SearchBarProps {
  onClose: () => void;
  onArtistSelect?: (artistName: string) => void;
}

const SearchBar = ({ onClose, onArtistSelect }: SearchBarProps) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { playPause, currentSong, isPlaying } = useAudio();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSongs([]);
      setFilteredArtists([]);
    } else {
      const lowerSearchTerm = searchTerm.toLowerCase();
      
      const filteredSongsList = songs.filter(song =>
        song.title.toLowerCase().includes(lowerSearchTerm) ||
        song.artist.toLowerCase().includes(lowerSearchTerm) ||
        song.genre.toLowerCase().includes(lowerSearchTerm)
      );
      setFilteredSongs(filteredSongsList);

      const filteredArtistsList = artists.filter(artist =>
        artist.name.toLowerCase().includes(lowerSearchTerm)
      );
      setFilteredArtists(filteredArtistsList);
    }
  }, [searchTerm, songs, artists]);

  const fetchData = async () => {
    try {
      const [songsResponse, artistsResponse] = await Promise.all([
        supabase.from('songs').select('*').order('title'),
        supabase.from('artists').select('*').order('name')
      ]);

      if (songsResponse.data) setSongs(songsResponse.data);
      if (artistsResponse.data) setArtists(artistsResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSongSelect = (song: Song) => {
    playPause(song, songs);
    onClose();
  };

  const handleArtistSelect = (artistName: string) => {
    if (onArtistSelect) {
      onArtistSelect(artistName);
    }
    onClose();
  };

  const isCurrentlyPlaying = (songId: string) => {
    return currentSong?.id === songId && isPlaying;
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm">
      <div className="fixed top-4 left-4 right-4 glass-effect rounded-2xl p-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Search Music</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <Command className="bg-transparent border-none">
          <div className="flex items-center border-b border-gray-600 px-3" cmdk-input-wrapper="">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50 text-gray-400" />
            <input
              placeholder="Search songs, artists, or genres..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-gray-400 text-white"
            />
          </div>
          <CommandList className="max-h-80 mt-4">
            {!searchTerm ? (
              <div className="text-gray-400 py-6 text-center text-sm">
                Start typing to search...
              </div>
            ) : (filteredArtists.length === 0 && filteredSongs.length === 0) ? (
              <div className="text-gray-400 py-6 text-center text-sm">
                No results found.
              </div>
            ) : (
              <>
                {filteredArtists.length > 0 && (
                  <CommandGroup heading="Artists" className="text-aurora-pink">
                    {filteredArtists.map((artist) => (
                      <CommandItem
                        key={artist.id}
                        onSelect={() => handleArtistSelect(artist.name)}
                        className="cursor-pointer text-white hover:bg-white/10 rounded-lg p-3"
                      >
                        <div className="flex items-center space-x-3 w-full">
                          <div className="w-8 h-8 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-full flex items-center justify-center">
                            <User size={14} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{artist.name}</p>
                            <p className="text-sm text-gray-400">{artist.listener_count} listeners</p>
                          </div>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}

                {filteredSongs.length > 0 && (
                  <CommandGroup heading="Songs" className="text-aurora-pink">
                    {filteredSongs.map((song) => (
                      <CommandItem
                        key={song.id}
                        onSelect={() => handleSongSelect(song)}
                        className="cursor-pointer text-white hover:bg-white/10 rounded-lg p-3"
                      >
                        <div className="flex items-center space-x-3 w-full">
                          <button className="w-8 h-8 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg flex items-center justify-center">
                            {isCurrentlyPlaying(song.id) ? (
                              <Pause size={14} className="text-white" />
                            ) : (
                              <Play size={14} className="text-white" />
                            )}
                          </button>
                          <div className="flex-1">
                            <p className="font-medium">{song.title}</p>
                            <p className="text-sm text-aurora-pink">{song.artist}</p>
                            <p className="text-xs text-gray-400">
                              {song.play_count || 0} plays • {song.genre}
                            </p>
                          </div>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </>
            )}
          </CommandList>
        </Command>
      </div>
    </div>
  );
};

export default SearchBar;
