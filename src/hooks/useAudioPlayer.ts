
import { useState, useCallback, useEffect } from 'react';
import { Song } from '@/types/song';
import { useAudioControl } from './useAudioControl';
import { usePlaylist } from './usePlaylist';

export const useAudioPlayer = () => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const { audioElement, isPlaying, playNewSong, pauseResume, stop: stopAudio } = useAudioControl();
  const { 
    playlist, 
    currentIndex, 
    getRandomSongFromDifferentArtist, 
    getNextSong, 
    getPreviousSong, 
    updatePlaylist 
  } = usePlaylist();

  // Handle song end
  useEffect(() => {
    if (audioElement) {
      const handleEnded = async () => {
        console.log('Song ended:', currentSong?.title);
        await playNextSong();
      };
      
      audioElement.addEventListener('ended', handleEnded);
      
      return () => {
        audioElement.removeEventListener('ended', handleEnded);
      };
    }
  }, [audioElement, currentSong?.title]);

  const playNextSong = useCallback(async () => {
    console.log('Playing next song...');
    
    const nextSong = getNextSong(currentSong);
    if (nextSong) {
      const success = await playNewSong(nextSong);
      if (success) {
        setCurrentSong(nextSong);
      }
    } else {
      // Play random song from different artist
      const randomSong = await getRandomSongFromDifferentArtist(currentSong?.artist);
      if (randomSong) {
        const success = await playNewSong(randomSong);
        if (success) {
          setCurrentSong(randomSong);
        }
      }
    }
  }, [currentSong, getNextSong, getRandomSongFromDifferentArtist, playNewSong]);

  const playPreviousSong = useCallback(async () => {
    console.log('Playing previous song...');
    
    const prevSong = getPreviousSong();
    if (prevSong) {
      const success = await playNewSong(prevSong);
      if (success) {
        setCurrentSong(prevSong);
      }
    } else {
      // Play random song from different artist for previous as well
      const randomSong = await getRandomSongFromDifferentArtist(currentSong?.artist);
      if (randomSong) {
        const success = await playNewSong(randomSong);
        if (success) {
          setCurrentSong(randomSong);
        }
      }
    }
  }, [getPreviousSong, getRandomSongFromDifferentArtist, currentSong?.artist, playNewSong]);

  const playPause = useCallback(async (song: Song, newPlaylist?: Song[]) => {
    if (newPlaylist) {
      updatePlaylist(newPlaylist, song.id);
    }

    // If clicking on the same song that's currently loaded
    if (currentSong?.id === song.id && audioElement) {
      await pauseResume();
    } else {
      // Playing a different song - stop current and play new one
      const success = await playNewSong(song);
      if (success) {
        setCurrentSong(song);
      }
    }
  }, [currentSong, audioElement, pauseResume, playNewSong, updatePlaylist]);

  const stop = useCallback(() => {
    console.log('Stopping audio player');
    stopAudio();
    setCurrentSong(null);
    updatePlaylist([], undefined);
  }, [stopAudio, updatePlaylist]);

  return {
    currentSong,
    isPlaying,
    audioElement,
    playlist,
    currentIndex,
    playPause,
    stop,
    nextSong: playNextSong,
    previousSong: playPreviousSong
  };
};
