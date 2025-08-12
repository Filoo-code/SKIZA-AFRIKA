
import { useState, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Song } from '@/types/song';
import { markSongAsPlayed } from '@/utils/playedSongsStorage';
import { incrementPlayCount, updateArtistListenerCount } from '@/utils/audioApi';

export const useAudioControl = () => {
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [youtubeIframe, setYoutubeIframe] = useState<HTMLIFrameElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();

  const stopCurrentSong = useCallback(() => {
    if (audioElement) {
      console.log('Stopping current audio');
      audioElement.pause();
      audioElement.currentTime = 0;
      
      // Properly clean up the audio source
      audioElement.removeAttribute('src');
      audioElement.load(); // This is important to reset the audio element
      
      setIsPlaying(false);
    }
    
    if (youtubeIframe) {
      console.log('Stopping current YouTube iframe');
      // Remove the iframe from DOM
      youtubeIframe.remove();
      setYoutubeIframe(null);
      setIsPlaying(false);
    }
  }, [audioElement, youtubeIframe]);

  const playNewSong = useCallback(async (song: Song) => {
    if (!song.file_url) {
      toast({
        title: "Error",
        description: "No audio file available for this song",
        variant: "destructive",
      });
      return false;
    }

    console.log('Playing new song:', song.title, 'URL:', song.file_url);
    console.log('Audio URL type:', typeof song.file_url);
    console.log('Audio URL length:', song.file_url?.length);
    
    // Always stop current song first
    stopCurrentSong();
    
    // Wait for cleanup to complete
    await new Promise(resolve => setTimeout(resolve, 200));

    // Check if this is a YouTube embed URL
    if (song.file_url.includes('youtube.com/embed')) {
      console.log('Creating hidden YouTube iframe for:', song.title);
      
      // Create a hidden iframe for YouTube playback
      const iframe = document.createElement('iframe');
      iframe.src = song.file_url;
      iframe.width = '0';
      iframe.height = '0';
      iframe.style.position = 'absolute';
      iframe.style.left = '-9999px';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';
      iframe.allow = 'autoplay';
      
      // Add to document body
      document.body.appendChild(iframe);
      
      setYoutubeIframe(iframe);
      setIsPlaying(true);
      
      console.log('Successfully started YouTube playback:', song.title);
      
      const isFirstPlay = markSongAsPlayed(song.id);
      if (isFirstPlay) {
        await incrementPlayCount(song.id);
        await updateArtistListenerCount(song.artist);
      }
      
      toast({
        title: "Now Playing",
        description: `${song.title} by ${song.artist}`,
      });
      
      return true;
    }

    // Handle regular audio files
    const audio = new Audio();
    
    // Set CORS mode for external URLs
    audio.crossOrigin = 'anonymous';
    audio.preload = 'metadata';
    
    // Set up error handling before setting src
    const handleError = (e: any) => {
      console.error('Audio error for', song.title, ':', e);
      const errorEvent = e.target?.error;
      
      // Provide more specific error messages
      let errorMessage = `Could not play "${song.title}".`;
      
      if (errorEvent) {
        switch (errorEvent.code) {
          case MediaError.MEDIA_ERR_ABORTED:
            errorMessage += ' Playback was aborted.';
            break;
          case MediaError.MEDIA_ERR_NETWORK:
            errorMessage += ' Network error occurred.';
            break;
          case MediaError.MEDIA_ERR_DECODE:
            errorMessage += ' Audio format not supported.';
            break;
          case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
            errorMessage += ' Audio source not supported.';
            break;
          default:
            errorMessage += ' Unknown error occurred.';
        }
      }
      
      toast({
        title: "Playback Error",
        description: errorMessage,
        variant: "destructive",
      });
      setIsPlaying(false);
    };

    const handleCanPlay = () => {
      console.log('Audio can play:', song.title);
    };

    const handleLoadStart = () => {
      console.log('Loading started for:', song.title);
    };

    const handleLoadedMetadata = () => {
      console.log('Metadata loaded for:', song.title);
    };

    // Add all event listeners before setting source
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    
    // Set the source and load
    console.log('Setting audio source to:', song.file_url);
    audio.src = song.file_url;
    console.log('Audio source set, now loading...');
    audio.load();

    try {
      // Wait for audio to be ready
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          reject(new Error('Audio loading timeout'));
        }, 10000); // 10 second timeout

        audio.addEventListener('canplaythrough', () => {
          clearTimeout(timeout);
          resolve(void 0);
        }, { once: true });

        audio.addEventListener('error', () => {
          clearTimeout(timeout);
          reject(new Error('Audio loading failed'));
        }, { once: true });
      });

      // Now try to play
      await audio.play();
      
      setAudioElement(audio);
      setIsPlaying(true);
      
      console.log('Successfully started playing:', song.title);
      
      const isFirstPlay = markSongAsPlayed(song.id);
      if (isFirstPlay) {
        await incrementPlayCount(song.id);
        await updateArtistListenerCount(song.artist);
      }
      
      toast({
        title: "Now Playing",
        description: `${song.title} by ${song.artist}`,
      });
      
      return true;
    } catch (error) {
      console.error('Error playing song:', error);
      // Clean up the failed audio element
      audio.removeAttribute('src');
      audio.load();
      
      // Only show user-facing error if it's not an interaction issue
      if (error.name !== 'NotAllowedError') {
        toast({
          title: "Playback Error",
          description: "Unable to start playback. The audio file may be incompatible or unavailable.",
          variant: "destructive",
        });
      }
      return false;
    }
  }, [stopCurrentSong, toast]);

  const pauseResume = useCallback(async () => {
    // YouTube iframes can't be paused/resumed easily, so we'll just stop/start
    if (youtubeIframe) {
      console.log('YouTube iframe detected - stopping instead of pausing');
      stopCurrentSong();
      return true;
    }

    if (!audioElement) return false;

    if (isPlaying) {
      console.log('Pausing current song');
      audioElement.pause();
      setIsPlaying(false);
    } else {
      try {
        console.log('Resuming song');
        await audioElement.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Error resuming song:', error);
        return false;
      }
    }
    return true;
  }, [audioElement, youtubeIframe, isPlaying, stopCurrentSong]);

  const stop = useCallback(() => {
    console.log('Stopping audio player');
    stopCurrentSong();
    setAudioElement(null);
    setYoutubeIframe(null);
  }, [stopCurrentSong]);

  return {
    audioElement,
    isPlaying,
    playNewSong,
    pauseResume,
    stop
  };
};
