
import React, { createContext, useContext, ReactNode } from 'react';
import { Song } from '@/types/song';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

interface AudioContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  audioElement: HTMLAudioElement | null;
  playlist: Song[];
  currentIndex: number;
  playPause: (song: Song, newPlaylist?: Song[]) => Promise<void>;
  stop: () => void;
  nextSong: () => void;
  previousSong: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
  children: ReactNode;
}

export const AudioProvider = ({ children }: AudioProviderProps) => {
  const audioPlayer = useAudioPlayer();

  return (
    <AudioContext.Provider value={audioPlayer}>
      {children}
    </AudioContext.Provider>
  );
};
