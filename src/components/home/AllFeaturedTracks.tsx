
import { Play, Pause, ArrowLeft, Music, Download } from 'lucide-react';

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

interface AllFeaturedTracksProps {
  tracks: Song[];
  onBack: () => void;
  onPlayPause: (song: Song, songList: Song[]) => void;
  isCurrentlyPlaying: (songId: string) => boolean;
}

const AllFeaturedTracks = ({ tracks, onBack, onPlayPause, isCurrentlyPlaying }: AllFeaturedTracksProps) => {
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

  return (
    <div className="min-h-screen pb-32 pt-8">
      <div className="mx-4">
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="mr-4 p-2 text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-black">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">ALL FEATURED TRACKS</span>
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tracks.map((track) => (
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
                      <Pause size={20} className="text-white" />
                    ) : (
                      <Play size={20} className="text-white" />
                    )}
                  </button>
                  {track.file_url && (
                    <button
                      onClick={(e) => handleDownload(track, e)}
                      className="p-2 bg-secondary rounded-full hover:scale-110 transition-transform"
                    >
                      <Download size={20} className="text-foreground" />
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
      </div>
    </div>
  );
};

export default AllFeaturedTracks;
