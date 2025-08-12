
import { ArrowRight, Music, Play, Pause, Download } from 'lucide-react';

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

interface FeaturedTracksProps {
  tracks: Song[];
  onPlayPause: (song: Song, songList: Song[]) => void;
  isCurrentlyPlaying: (songId: string) => boolean;
  onViewAll: () => void;
}

const FeaturedTracks = ({ tracks, onPlayPause, isCurrentlyPlaying, onViewAll }: FeaturedTracksProps) => {
  const handleDownload = (track: Song, e: React.MouseEvent) => {
    e.stopPropagation();
    if (track.file_url) {
      const link = document.createElement('a');
      link.href = track.file_url;
      link.download = `${track.artist} - ${track.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (tracks.length === 0) return null;

  return (
    <section className="mx-4 mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Featured Tracks</h2>
        <button 
          onClick={onViewAll}
          className="flex items-center text-primary hover:text-primary/80 transition-colors"
        >
          View All <ArrowRight size={16} className="ml-1" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tracks.slice(0, 4).map((track) => (
          <div key={track.id} className="song-card group cursor-pointer">
            <div className="aspect-square bg-gradient-to-br from-primary to-primary/70 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
              {track.cover_url ? (
                <img 
                  src={track.cover_url} 
                  alt={track.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-black/20 flex items-center justify-center">
                  <Music className="w-6 h-6 text-white" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                <button
                  onClick={() => onPlayPause(track, tracks)}
                  className="p-2 bg-primary rounded-full hover:scale-110 transition-transform"
                >
                  {isCurrentlyPlaying(track.id) ? (
                    <Pause size={16} className="text-white" />
                  ) : (
                    <Play size={16} className="text-white" />
                  )}
                </button>
                {track.file_url && (
                  <button
                    onClick={(e) => handleDownload(track, e)}
                    className="p-2 bg-secondary rounded-full hover:scale-110 transition-transform"
                  >
                    <Download size={16} className="text-foreground" />
                  </button>
                )}
              </div>
            </div>
            <h3 className="font-semibold text-foreground text-sm mb-1">{track.title}</h3>
            <p className="text-primary text-xs mb-1">{track.artist}</p>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">{track.genre}</span>
              <span className="text-xs text-muted-foreground">{track.play_count || 0} plays</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTracks;
