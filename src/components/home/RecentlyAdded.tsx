
import { Play, Pause } from 'lucide-react';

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

interface RecentlyAddedProps {
  tracks: Song[];
  onPlayPause: (song: Song, songList: Song[]) => void;
  isCurrentlyPlaying: (songId: string) => boolean;
}

const RecentlyAdded = ({ tracks, onPlayPause, isCurrentlyPlaying }: RecentlyAddedProps) => {
  if (tracks.length === 0) return null;

  return (
    <section className="mx-4 mb-12">
      <h2 className="text-2xl font-bold text-white mb-6">Recently Added</h2>
      <div className="space-y-3">
        {tracks.map((track, index) => (
          <div key={track.id} className="glass-effect rounded-xl p-4 flex items-center space-x-4 hover:bg-white/10 transition-all duration-300">
            <div className="w-8 h-8 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">{index + 1}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white">{track.title}</h3>
              <p className="text-aurora-pink text-sm">{track.artist}</p>
              <p className="text-gray-400 text-xs">
                {track.play_count || 0} plays • {track.genre}
              </p>
            </div>
            <button 
              className="p-2 hover:bg-aurora-pink/20 rounded-full transition-colors"
              onClick={() => onPlayPause(track, tracks)}
            >
              {isCurrentlyPlaying(track.id) ? (
                <Pause size={12} className="text-aurora-pink" />
              ) : (
                <Play size={12} className="text-aurora-pink" />
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyAdded;
