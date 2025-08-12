
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface AddGenreFormProps {
  onGenreAdded: () => void;
}

const AddGenreForm = ({ onGenreAdded }: AddGenreFormProps) => {
  const { toast } = useToast();
  const [newGenre, setNewGenre] = useState({
    name: '',
    description: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { error } = await supabase
        .from('genres')
        .insert([newGenre]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Genre added successfully!",
      });

      setNewGenre({ name: '', description: '' });
      onGenreAdded();
    } catch (error) {
      console.error('Error adding genre:', error);
      toast({
        title: "Error",
        description: "Failed to add genre",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-gray-800/50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Plus className="w-5 h-5 mr-2" />
        Add New Genre
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Genre Name"
          value={newGenre.name}
          onChange={(e) => setNewGenre({ ...newGenre, name: e.target.value })}
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          required
        />
        <textarea
          placeholder="Genre Description (optional)"
          value={newGenre.description}
          onChange={(e) => setNewGenre({ ...newGenre, description: e.target.value })}
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white h-20 resize-none"
        />
        <button
          type="submit"
          className="w-full px-4 py-2 bg-gradient-to-r from-aurora-pink to-aurora-purple text-white rounded-lg hover:from-aurora-purple hover:to-aurora-pink transition-all"
        >
          Add Genre
        </button>
      </form>
    </div>
  );
};

export default AddGenreForm;
