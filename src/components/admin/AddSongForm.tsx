
import { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Genre {
  id: string;
  name: string;
}

interface AddSongFormProps {
  genres: Genre[];
  onSongAdded: () => void;
}

const AddSongForm = ({ genres, onSongAdded }: AddSongFormProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  
  const [newSong, setNewSong] = useState({
    title: '',
    artist: '',
    genre: '',
    lyrics: '',
    file: null as File | null,
    cover: null as File | null
  });

  const handleFileUpload = async (file: File, type: 'audio' | 'image'): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const bucketName = type === 'audio' ? 'songs' : 'covers';
      
      const { data, error } = await supabase.storage
        .from(bucketName)
        .upload(fileName, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from(bucketName)
        .getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      toast({
        title: "Error",
        description: `Failed to upload ${type} file`,
        variant: "destructive",
      });
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    
    try {
      let fileUrl = '';
      let coverUrl = '';

      // Upload audio file
      if (newSong.file) {
        const uploadedFileUrl = await handleFileUpload(newSong.file, 'audio');
        if (!uploadedFileUrl) {
          setIsUploading(false);
          return;
        }
        fileUrl = uploadedFileUrl;
      }

      // Upload cover image if provided
      if (newSong.cover) {
        const uploadedCoverUrl = await handleFileUpload(newSong.cover, 'image');
        if (uploadedCoverUrl) {
          coverUrl = uploadedCoverUrl;
        }
      }

      const { error } = await supabase
        .from('songs')
        .insert([{
          title: newSong.title,
          artist: newSong.artist,
          genre: newSong.genre,
          lyrics: newSong.lyrics || null,
          file_url: fileUrl,
          cover_url: coverUrl
        }]);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Song added successfully!",
      });

      setNewSong({ title: '', artist: '', genre: '', lyrics: '', file: null, cover: null });
      onSongAdded();
    } catch (error) {
      console.error('Error adding song:', error);
      toast({
        title: "Error",
        description: "Failed to add song",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-gray-800/50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Plus className="w-5 h-5 mr-2" />
        Add New Song
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Song Title"
          value={newSong.title}
          onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
          className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          required
        />
        <input
          type="text"
          placeholder="Artist Name"
          value={newSong.artist}
          onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
          className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          required
        />
        <select
          value={newSong.genre}
          onChange={(e) => setNewSong({ ...newSong, genre: e.target.value })}
          className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
          required
        >
          <option value="">Select Genre</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.name}>{genre.name}</option>
          ))}
        </select>
        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Audio File *</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setNewSong({ ...newSong, file: e.target.files?.[0] || null })}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-aurora-pink file:text-white hover:file:bg-aurora-purple"
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="text-white text-sm mb-1">Cover Image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setNewSong({ ...newSong, cover: e.target.files?.[0] || null })}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-aurora-pink file:text-white hover:file:bg-aurora-purple"
          />
        </div>
        <div className="md:col-span-2 flex flex-col">
          <label className="text-white text-sm mb-1">Lyrics (optional)</label>
          <textarea
            placeholder="Enter song lyrics..."
            value={newSong.lyrics}
            onChange={(e) => setNewSong({ ...newSong, lyrics: e.target.value })}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white h-32 resize-vertical"
          />
        </div>
        <button
          type="submit"
          disabled={isUploading}
          className="md:col-span-2 px-4 py-2 bg-gradient-to-r from-aurora-pink to-aurora-purple text-white rounded-lg hover:from-aurora-purple hover:to-aurora-pink transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isUploading ? (
            <>
              <Upload className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            'Add Song'
          )}
        </button>
      </form>
    </div>
  );
};

export default AddSongForm;
