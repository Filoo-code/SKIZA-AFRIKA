
import { Volume, VolumeX } from 'lucide-react';

interface FloatingPlayerVolumeProps {
  volume: number;
  isMuted: boolean;
  onVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onMuteToggle: () => void;
}

const FloatingPlayerVolume = ({
  volume,
  isMuted,
  onVolumeChange,
  onMuteToggle
}: FloatingPlayerVolumeProps) => {
  return (
    <div className="hidden md:flex items-center space-x-2">
      <button onClick={onMuteToggle} className="text-gray-400 hover:text-white transition-colors">
        {isMuted || volume === 0 ? <VolumeX size={14} /> : <Volume size={14} />}
      </button>
      <input
        type="range"
        min="0"
        max="100"
        value={isMuted ? 0 : volume}
        onChange={onVolumeChange}
        className="w-12 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #FF6B9D 0%, #FF6B9D ${isMuted ? 0 : volume}%, #374151 ${isMuted ? 0 : volume}%, #374151 100%)`
        }}
      />
    </div>
  );
};

export default FloatingPlayerVolume;
