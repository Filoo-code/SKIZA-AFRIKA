import React, { useState, useEffect, useCallback } from 'react';
import { Search, Play, Pause, Download, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useYouTubeSearch, YouTubeSong } from '@/hooks/useYouTubeSearch';
import { useYouTubeAudio } from '@/hooks/useYouTubeAudio';
import { useAudio } from '@/contexts/AudioContext';
import { useToast } from '@/hooks/use-toast';

const YouTubeSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<YouTubeSong[]>([]);
  const { searchYouTube, loading, error } = useYouTubeSearch();
  const { getAudioStream, getDownloadUrl, loading: audioLoading } = useYouTubeAudio();
  const { currentSong, isPlaying, playPause } = useAudio();
  const { toast } = useToast();

  // Auto-search function with debounce
  const debouncedSearch = useCallback(
    async (query: string) => {
      if (query.trim().length > 2) {
        const results = await searchYouTube(query.trim());
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    },
    [searchYouTube]
  );

  // Debounce the search
  useEffect(() => {
    const timer = setTimeout(() => {
      debouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery, debouncedSearch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const results = await searchYouTube(searchQuery.trim());
    setSearchResults(results);
  };

  const handlePlay = async (song: YouTubeSong) => {
    try {
      // Get audio stream URL from YouTube
      const audioData = await getAudioStream(song.youtube_id);
      
      if (!audioData || !audioData.audioUrl) {
        toast({
          title: "Playback Error",
          description: "Could not extract audio from this YouTube video.",
          variant: "destructive",
        });
        return;
      }

      // Convert YouTube song to Song format for audio player
      const audioSong = {
        id: song.id,
        title: song.title,
        artist: song.artist,
        genre: song.genre,
        file_url: audioData.audioUrl,
        cover_url: song.cover_url,
        duration: song.duration,
        created_at: new Date().toISOString(),
        play_count: 0
      };

      await playPause(audioSong, [audioSong]);
    } catch (error) {
      console.error('Error playing YouTube song:', error);
      toast({
        title: "Playback Error",
        description: "Failed to play this song. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = async (song: YouTubeSong) => {
    try {
      const downloadData = await getDownloadUrl(song.youtube_id);
      
      if (!downloadData || !downloadData.downloadUrl) {
        toast({
          title: "Download Error",
          description: "Could not generate download link for this video.",
          variant: "destructive",
        });
        return;
      }

      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = downloadData.downloadUrl;
      link.download = downloadData.filename || `${song.title}.mp3`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Download Started",
        description: `Downloading "${song.title}"...`,
        variant: "default",
      });
    } catch (error) {
      console.error('Error downloading YouTube song:', error);
      toast({
        title: "Download Error",
        description: "Failed to download this song. Please try again.",
        variant: "destructive",
      });
    }
  };

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatViewCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M views`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K views`;
    }
    return `${count} views`;
  };

  const isCurrentlyPlaying = (songId: string): boolean => {
    return currentSong?.id === songId && isPlaying;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Search YouTube Music</h2>
        
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="text"
            placeholder="Search for songs, artists, or albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={loading || audioLoading}>
            <Search className="w-4 h-4 mr-2" />
            {loading || audioLoading ? 'Processing...' : 'Search'}
          </Button>
        </form>

        {error && (
          <div className="text-red-400 text-sm">
            Error: {error}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {searchResults.map((song) => (
          <Card key={song.id} className="glass-effect border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg overflow-hidden flex-shrink-0">
                  {song.cover_url ? (
                    <img 
                      src={song.cover_url} 
                      alt={song.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">{song.title}</h3>
                  <p className="text-aurora-pink text-sm truncate">{song.artist}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      YouTube
                    </Badge>
                    {song.duration && (
                      <span className="text-gray-400 text-xs">
                        {formatDuration(song.duration)}
                      </span>
                    )}
                    {song.view_count && (
                      <span className="text-gray-400 text-xs">
                        {formatViewCount(Number(song.view_count))}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs truncate mt-1">
                    {song.channel_title}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePlay(song)}
                    className="p-2 hover:bg-aurora-pink/20"
                    disabled={audioLoading}
                  >
                    {isCurrentlyPlaying(song.id) ? (
                      <Pause className="w-4 h-4 text-aurora-pink" />
                    ) : (
                      <Play className="w-4 h-4 text-aurora-pink" />
                    )}
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-2 hover:bg-aurora-pink/20"
                    onClick={() => {
                      toast({
                        title: "Add to Library",
                        description: "This feature would add the song to your music library.",
                        variant: "default",
                      });
                    }}
                  >
                    <Plus className="w-4 h-4 text-aurora-pink" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-2 hover:bg-aurora-pink/20"
                    onClick={() => handleDownload(song)}
                    disabled={audioLoading}
                  >
                    <Download className="w-4 h-4 text-aurora-pink" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {searchResults.length === 0 && searchQuery && !loading && (
        <div className="text-center text-gray-400 py-8">
          No results found for "{searchQuery}". Try a different search term.
        </div>
      )}
    </div>
  );
};

export default YouTubeSearch;