
import { useState, useCallback } from 'react';
import { Song } from '@/types/song';
import { supabase } from '@/integrations/supabase/client';

export const usePlaylist = () => {
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const getRandomSongFromDifferentArtist = useCallback(async (currentArtist?: string) => {
    try {
      let query = supabase
        .from('songs')
        .select('*')
        .not('file_url', 'is', null);

      if (currentArtist) {
        query = query.neq('artist', currentArtist);
      }

      const { data: songs, error } = await query;

      if (error) throw error;

      if (songs && songs.length > 0) {
        const randomIndex = Math.floor(Math.random() * songs.length);
        return songs[randomIndex];
      }
      return null;
    } catch (error) {
      console.error('Error fetching random song:', error);
      return null;
    }
  }, []);

  const getNextSong = useCallback((currentSong?: Song) => {
    if (playlist.length > 0 && currentIndex < playlist.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      return playlist[nextIndex];
    }
    return null;
  }, [playlist, currentIndex]);

  const getPreviousSong = useCallback(() => {
    if (playlist.length > 0 && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      return playlist[prevIndex];
    }
    return null;
  }, [playlist, currentIndex]);

  const updatePlaylist = useCallback((newPlaylist: Song[], songId?: string) => {
    setPlaylist(newPlaylist);
    if (songId) {
      const songIndex = newPlaylist.findIndex(s => s.id === songId);
      setCurrentIndex(songIndex >= 0 ? songIndex : 0);
    }
  }, []);

  return {
    playlist,
    currentIndex,
    getRandomSongFromDifferentArtist,
    getNextSong,
    getPreviousSong,
    updatePlaylist,
    setCurrentIndex
  };
};
