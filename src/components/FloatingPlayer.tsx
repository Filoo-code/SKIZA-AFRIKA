
import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useAudio } from '../contexts/AudioContext';
import LyricsDisplay from './LyricsDisplay';
import FloatingPlayerMenu from './player/FloatingPlayerMenu';
import FloatingPlayerTrackInfo from './player/FloatingPlayerTrackInfo';
import FloatingPlayerWaveform from './player/FloatingPlayerWaveform';
import FloatingPlayerControls from './player/FloatingPlayerControls';
import FloatingPlayerVolume from './player/FloatingPlayerVolume';
import FloatingPlayerProgress from './player/FloatingPlayerProgress';

const FloatingPlayer = () => {
  const { currentSong, isPlaying, playPause, audioElement, nextSong, previousSong } = useAudio();
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [hideTimeout, setHideTimeout] = useState<NodeJS.Timeout | null>(null);

  // Auto-hide functionality
  useEffect(() => {
    if (!isPlaying) {
      // Clear any existing timeout
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
      
      // Set timeout to hide player after 5 seconds of inactivity
      const timeout = setTimeout(() => {
        setIsVisible(false);
        setIsExpanded(false);
      }, 5000);
      
      setHideTimeout(timeout);
    } else {
      // Show player when playing
      setIsVisible(true);
      if (hideTimeout) {
        clearTimeout(hideTimeout);
        setHideTimeout(null);
      }
    }

    return () => {
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
    };
  }, [isPlaying]);

  // Show player on mouse movement
  useEffect(() => {
    const handleMouseMove = () => {
      setIsVisible(true);
      if (hideTimeout) {
        clearTimeout(hideTimeout);
      }
      
      if (!isPlaying) {
        const timeout = setTimeout(() => {
          setIsVisible(false);
          setIsExpanded(false);
        }, 3000);
        setHideTimeout(timeout);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [isPlaying, hideTimeout]);

  // Update time and duration
  useEffect(() => {
    if (audioElement) {
      const updateTime = () => setCurrentTime(audioElement.currentTime);
      const updateDuration = () => setDuration(audioElement.duration);
      
      audioElement.addEventListener('timeupdate', updateTime);
      audioElement.addEventListener('loadedmetadata', updateDuration);
      audioElement.addEventListener('durationchange', updateDuration);
      
      return () => {
        audioElement.removeEventListener('timeupdate', updateTime);
        audioElement.removeEventListener('loadedmetadata', updateDuration);
        audioElement.removeEventListener('durationchange', updateDuration);
      };
    }
  }, [audioElement]);

  // Update volume when changed
  useEffect(() => {
    if (audioElement) {
      audioElement.volume = isMuted ? 0 : volume / 100;
    }
  }, [audioElement, volume, isMuted]);

  const handlePlayPause = () => {
    if (currentSong) {
      playPause(currentSong);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Don't show the player if no song is selected
  if (!currentSong) {
    return null;
  }

  return (
    <>
      <div className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 z-40 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      } ${isExpanded ? 'mb-4' : 'mb-0'}`}>
        {/* Expand/Collapse Button */}
        <div className="flex justify-center mb-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="bg-card hover:bg-card/90 p-2 rounded-t-lg shadow-lg hover:scale-105 transition-all border border-border border-b-0"
          >
            {isExpanded ? (
              <ChevronDown size={16} className="text-foreground" />
            ) : (
              <ChevronUp size={16} className="text-foreground" />
            )}
          </button>
        </div>

        <div className="w-80 max-w-[calc(100vw-2rem)]">
          {/* Menu Bar - only show when expanded */}
          {isExpanded && (
            <FloatingPlayerMenu 
              currentSong={currentSong}
              onShowLyrics={() => setShowLyrics(true)}
            />
          )}

          {/* Player */}
          <div className="bg-card border border-border rounded-t-xl p-4 shadow-lg">
            <div className="flex items-center space-x-4">
              {/* Track Info */}
              <FloatingPlayerTrackInfo currentSong={currentSong} />

              {/* Waveform visualization - only show when expanded */}
              {isExpanded && <FloatingPlayerWaveform isPlaying={isPlaying} />}

              {/* Controls */}
              <FloatingPlayerControls
                isPlaying={isPlaying}
                isShuffled={isShuffled}
                currentSong={currentSong}
                onPlayPause={handlePlayPause}
                onPrevious={previousSong}
                onNext={nextSong}
                onShuffleToggle={() => setIsShuffled(!isShuffled)}
              />
              
              {/* Volume Controls - only show when expanded */}
              {isExpanded && (
                <FloatingPlayerVolume
                  volume={volume}
                  isMuted={isMuted}
                  onVolumeChange={handleVolumeChange}
                  onMuteToggle={toggleMute}
                />
              )}
            </div>

            {/* Progress bar - only show when expanded */}
            {isExpanded && (
              <FloatingPlayerProgress
                currentTime={currentTime}
                duration={duration}
                audioElement={audioElement}
              />
            )}
          </div>
        </div>
      </div>

      {/* Lyrics Display */}
      <LyricsDisplay 
        isVisible={showLyrics} 
        onClose={() => setShowLyrics(false)} 
      />
    </>
  );
};

export default FloatingPlayer;
