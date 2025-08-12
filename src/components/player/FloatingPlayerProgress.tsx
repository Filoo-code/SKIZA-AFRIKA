
import { useRef } from 'react';

interface FloatingPlayerProgressProps {
  currentTime: number;
  duration: number;
  audioElement: HTMLAudioElement | null;
}

const FloatingPlayerProgress = ({ currentTime, duration, audioElement }: FloatingPlayerProgressProps) => {
  const progressRef = useRef<HTMLDivElement>(null);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioElement && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      const newTime = percent * duration;
      audioElement.currentTime = newTime;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="mt-3 flex items-center space-x-2">
      <span className="text-xs text-gray-400">{formatTime(currentTime)}</span>
      <div 
        ref={progressRef}
        className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden cursor-pointer"
        onClick={handleSeek}
      >
        <div 
          className="h-full bg-gradient-to-r from-aurora-pink to-aurora-purple transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <span className="text-xs text-gray-400">
        {formatTime(duration)}
      </span>
    </div>
  );
};

export default FloatingPlayerProgress;
