import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface YouTubeAudioResponse {
  audioUrl?: string;
  downloadUrl?: string;
  title?: string;
  duration?: number;
  thumbnail?: string;
  filename?: string;
  size?: number;
}

export const useYouTubeAudio = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAudioStream = useCallback(async (videoId: string): Promise<YouTubeAudioResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('youtube-audio', {
        body: { videoId, action: 'stream' }
      });

      if (error) {
        throw new Error(error.message || 'Failed to get audio stream');
      }

      if (!data) {
        throw new Error('No audio data received');
      }

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('YouTube audio stream error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const getDownloadUrl = useCallback(async (videoId: string): Promise<YouTubeAudioResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.functions.invoke('youtube-audio', {
        body: { videoId, action: 'download' }
      });

      if (error) {
        throw new Error(error.message || 'Failed to get download URL');
      }

      if (!data) {
        throw new Error('No download data received');
      }

      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('YouTube download error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getAudioStream,
    getDownloadUrl,
    loading,
    error
  };
};