
import { useState, useEffect } from 'react';
import { useAudio } from '../contexts/AudioContext';

interface LyricsDisplayProps {
  isVisible: boolean;
  onClose: () => void;
}

const LyricsDisplay = ({ isVisible, onClose }: LyricsDisplayProps) => {
  const { currentSong, audioElement } = useAudio();
  const [currentTime, setCurrentTime] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (audioElement) {
      const updateTime = () => {
        const time = audioElement.currentTime;
        setCurrentTime(time);
        
        // Update current line based on audio time
        if (currentSong?.lyrics) {
          const lines = currentSong.lyrics.split('\n').filter(line => line.trim());
          const duration = audioElement.duration || 1;
          const lineIndex = Math.floor((time / duration) * lines.length);
          setCurrentLineIndex(Math.min(lineIndex, lines.length - 1));
        }
      };
      
      audioElement.addEventListener('timeupdate', updateTime);
      return () => audioElement.removeEventListener('timeupdate', updateTime);
    }
  }, [audioElement, currentSong?.lyrics]);

  // Reset line index when song changes
  useEffect(() => {
    setCurrentLineIndex(0);
  }, [currentSong?.id]);

  if (!isVisible || !currentSong?.lyrics) return null;

  // Parse lyrics into lines
  const lyricsLines = currentSong.lyrics.split('\n').filter(line => line.trim());

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl h-full max-h-[80vh] bg-gradient-to-b from-card to-background rounded-2xl overflow-hidden border border-border">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{currentSong.title}</h2>
              <p className="text-primary text-lg">{currentSong.artist}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-secondary rounded-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Lyrics */}
        <div className="p-6 h-full overflow-y-auto">
          <div className="space-y-4">
            {lyricsLines.map((line, index) => (
              <div
                key={index}
                className={`text-lg transition-all duration-500 ${
                  index === currentLineIndex
                    ? 'text-primary font-semibold text-xl scale-105'
                    : index < currentLineIndex
                    ? 'text-muted-foreground'
                    : 'text-foreground/70'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LyricsDisplay;
