import { Volume2, Heart, Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Type, Download } from 'lucide-react';
import { useState } from 'react';
import { useAudio } from '../contexts/AudioContext';
import LyricsDisplay from './LyricsDisplay';

const NowPlayingPage = () => {
  const { currentSong, isPlaying, playPause, nextSong, previousSong } = useAudio();
  const [showLyrics, setShowLyrics] = useState(false);

  const handleDownload = () => {
    if (currentSong?.file_url) {
      const link = document.createElement('a');
      link.href = currentSong.file_url;
      link.download = `${currentSong.artist} - ${currentSong.title}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (!currentSong) {
    return (
      <div className="min-h-screen pb-32 pt-8 flex items-center justify-center">
        <div className="text-center">
          <div className="glass-panel p-8">
            <Volume2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Song Playing</h3>
            <p className="text-muted-foreground">Select a song to start your African rhythm journey!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen pb-32 pt-8 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          {/* Album Art / Lyrics Display */}
          <div className="w-80 h-80 mb-8 relative">
            {showLyrics && currentSong.lyrics ? (
              <div className="w-full h-full bg-card rounded-3xl p-6 overflow-y-auto border border-border">
                <div className="text-center space-y-2">
                  {currentSong.lyrics.split('\n').filter(line => line.trim()).map((line, index) => (
                    <p key={index} className="text-foreground text-sm leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary to-primary/70 rounded-3xl flex items-center justify-center overflow-hidden">
                {currentSong.cover_url ? (
                  <img 
                    src={currentSong.cover_url} 
                    alt={currentSong.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Volume2 className="w-24 h-24 text-white" />
                )}
              </div>
            )}
          </div>

          {/* Song Info */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">{currentSong.title}</h1>
            <p className="text-xl text-primary mb-1">{currentSong.artist}</p>
            <p className="text-muted-foreground">{currentSong.genre} • {currentSong.play_count || 0} plays</p>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-6 mb-8">
            <button className="p-3 text-muted-foreground hover:text-primary transition-colors">
              <Shuffle size={24} />
            </button>
            
            <button 
              onClick={previousSong}
              className="p-3 text-foreground hover:text-primary transition-colors"
            >
              <SkipBack size={28} />
            </button>
            
            <button 
              onClick={() => playPause(currentSong)}
              className="p-4 bg-gradient-to-r from-primary to-primary/80 rounded-full text-primary-foreground hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={32} /> : <Play size={32} />}
            </button>
            
            <button 
              onClick={nextSong}
              className="p-3 text-foreground hover:text-primary transition-colors"
            >
              <SkipForward size={28} />
            </button>
            
            <button className="p-3 text-muted-foreground hover:text-primary transition-colors">
              <Repeat size={24} />
            </button>
          </div>

          {/* Additional Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-muted-foreground hover:text-red-400 transition-colors">
              <Heart size={20} />
            </button>
            
            {currentSong.lyrics && (
              <button 
                onClick={() => setShowLyrics(!showLyrics)}
                className={`p-2 transition-colors ${
                  showLyrics ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
              >
                <Type size={20} />
              </button>
            )}
            
            {currentSong.file_url && (
              <button 
                onClick={handleDownload}
                className="p-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Download size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lyrics Modal - keeping the original modal for expanded view */}
      <LyricsDisplay 
        isVisible={false} 
        onClose={() => {}} 
      />
    </>
  );
};

export default NowPlayingPage;
