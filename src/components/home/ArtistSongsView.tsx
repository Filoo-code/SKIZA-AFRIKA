
import { Play, Pause, Download } from 'lucide-react';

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

interface ArtistSongsViewProps {
  artistName: string;
  songs: Song[];
  onBack: () => void;
  onPlayPause: (song: Song, songList: Song[]) => void;
  isCurrentlyPlaying: (songId: string) => boolean;
}

const ArtistSongsView = ({ artistName, songs, onBack, onPlayPause, isCurrentlyPlaying }: ArtistSongsViewProps) => {
  const handleDownload = (song: Song, e: React.MouseEvent) => {
    e.stopPropagation();
    if (song.file_url) {
      const link = document.createElement('a');
      link.href = song.file_url;
      link.download = `${song.artist} - ${song.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen pb-32 pt-8">
      <div className="mx-4">
        <div className="text-center mb-8">
          <button
            onClick={onBack}
            className="mb-4 text-primary hover:text-primary/80 transition-colors"
          >
            ← Back to Home
          </button>
          <h1 className="text-4xl font-black mb-4">
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{artistName.toUpperCase()}</span>
          </h1>
          <p className="text-muted-foreground">{songs.length} songs available</p>
        </div>

        <div className="space-y-4">
          {songs.map((song) => (
            <div key={song.id} className="glass-panel p-4 flex items-center space-x-4 hover:bg-card/90 transition-all duration-300">
              <button 
                className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center hover:scale-105 transition-transform"
                onClick={() => onPlayPause(song, songs)}
              >
                {isCurrentlyPlaying(song.id) ? (
                  <Pause className="w-4 h-4 text-white" />
                ) : (
                  <Play className="w-4 h-4 text-white" />
                )}
              </button>
              <div className="flex-1">
                <h3 className="text-foreground font-semibold">{song.title}</h3>
                <p className="text-primary text-sm">{song.artist}</p>
                <p className="text-muted-foreground text-xs">
                  {song.play_count || 0} plays • {song.genre}
                </p>
              </div>
              {song.file_url && (
                <button
                  onClick={(e) => handleDownload(song, e)}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Download size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArtistSongsView;
