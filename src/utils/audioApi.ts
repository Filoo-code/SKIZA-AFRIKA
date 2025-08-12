
import { supabase } from '@/integrations/supabase/client';

export const incrementPlayCount = async (songId: string) => {
  try {
    const { error } = await supabase.rpc('increment_play_count', { song_id: songId });
    if (error) console.error('Error incrementing play count:', error);
  } catch (error) {
    console.error('Error incrementing play count:', error);
  }
};

export const updateArtistListenerCount = async (artistName: string) => {
  try {
    const { error } = await supabase.rpc('update_artist_listener_count', { artist_name: artistName });
    if (error) console.error('Error updating artist listener count:', error);
  } catch (error) {
    console.error('Error updating artist listener count:', error);
  }
};
