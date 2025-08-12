
import { Music } from 'lucide-react';
import { Song } from '@/types/song';

interface FloatingPlayerTrackInfoProps {
  currentSong: Song;
}

const FloatingPlayerTrackInfo = ({ currentSong }: FloatingPlayerTrackInfoProps) => {
  return (
    <div className="flex items-center space-x-3 flex-1">
      <div className="w-10 h-10 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg flex items-center justify-center">
        {currentSong.cover_url ? (
          <img 
            src={currentSong.cover_url} 
            alt={currentSong.title}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <Music className="w-5 h-5 text-white" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold text-sm truncate">{currentSong.title}</p>
        <p className="text-aurora-pink text-xs truncate">{currentSong.artist}</p>
      </div>
    </div>
  );
};

export default FloatingPlayerTrackInfo;
