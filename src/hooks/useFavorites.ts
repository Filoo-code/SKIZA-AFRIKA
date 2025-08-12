
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchFavorites();
    } else {
      setFavorites([]);
    }
  }, [user]);

  const fetchFavorites = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('favorites' as any)
        .select('song_id')
        .eq('user_id', user.id);

      if (error) throw error;
      setFavorites(data?.map((f: any) => f.song_id) || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const toggleFavorite = async (songId: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to add favorites",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const isFavorite = favorites.includes(songId);

      if (isFavorite) {
        const { error } = await supabase
          .from('favorites' as any)
          .delete()
          .eq('user_id', user.id)
          .eq('song_id', songId);

        if (error) throw error;
        setFavorites(prev => prev.filter(id => id !== songId));
        toast({
          title: "Removed from favorites",
          description: "Song removed from your favorites",
        });
      } else {
        const { error } = await supabase
          .from('favorites' as any)
          .insert({
            user_id: user.id,
            song_id: songId
          });

        if (error) throw error;
        setFavorites(prev => [...prev, songId]);
        toast({
          title: "Added to favorites",
          description: "Song added to your favorites",
        });
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast({
        title: "Error",
        description: "Failed to update favorites",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite: (songId: string) => favorites.includes(songId)
  };
};
