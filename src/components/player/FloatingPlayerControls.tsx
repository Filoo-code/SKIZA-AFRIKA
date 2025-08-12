
import { Play, Pause, ArrowLeft, ArrowRight, Shuffle } from 'lucide-react';
import { Song } from '@/types/song';

interface FloatingPlayerControlsProps {
  isPlaying: boolean;
  isShuffled: boolean;
  currentSong: Song | null;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onShuffleToggle: () => void;
}

const FloatingPlayerControls = ({
  isPlaying,
  isShuffled,
  currentSong,
  onPlayPause,
  onPrevious,
  onNext,
  onShuffleToggle
}: FloatingPlayerControlsProps) => {
  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={onShuffleToggle}
        className={`spotify-button ${
          isShuffled ? 'active' : ''
        }`}
      >
        <Shuffle size={14} />
      </button>
      
      <button 
        onClick={onPrevious}
        className="spotify-button"
      >
        <ArrowLeft size={16} />
      </button>
      
      <button
        onClick={onPlayPause}
        className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-full transition-all duration-200 hover:scale-110 shadow-sm"
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      
      <button 
        onClick={onNext}
        className="spotify-button"
      >
        <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default FloatingPlayerControls;
