
import { Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface Genre {
  id: string;
  name: string;
  description?: string;
}

interface GenresListProps {
  genres: Genre[];
  onGenreDeleted: () => void;
}

const GenresList = ({ genres, onGenreDeleted }: GenresListProps) => {
  const { toast } = useToast();

  const handleDelete = async (genre: Genre) => {
    if (!confirm(`Are you sure you want to delete the "${genre.name}" genre?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('genres')
        .delete()
        .eq('id', genre.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Genre deleted successfully!",
      });

      onGenreDeleted();
    } catch (error) {
      console.error('Error deleting genre:', error);
      toast({
        title: "Error",
        description: "Failed to delete genre",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">All Genres</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {genres.map((genre) => (
          <div key={genre.id} className="bg-gray-800/30 rounded-lg p-4 flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-1">{genre.name}</h4>
              {genre.description && (
                <p className="text-gray-400 text-sm">{genre.description}</p>
              )}
            </div>
            <button
              onClick={() => handleDelete(genre)}
              className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors ml-4"
              title="Delete Genre"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenresList;
