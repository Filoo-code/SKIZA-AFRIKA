import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface YouTubeSong {
  id: string;
  title: string;
  artist: string;
  genre: string;
  youtube_id: string;
  cover_url?: string;
  duration?: number;
  description?: string;
  published_at?: string;
  channel_title?: string;
  view_count?: number;
}

export const useYouTubeSearch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchYouTube = useCallback(async (query: string, maxResults = 10): Promise<YouTubeSong[]> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('youtube-search', {
        body: { query, maxResults }
      });

      if (error) {
        throw new Error(error.message || 'Failed to search YouTube');
      }

      if (!data || !data.songs) {
        throw new Error('Invalid response from YouTube search');
      }

      return data.songs;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('YouTube search error:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchYouTube,
    loading,
    error
  };
};