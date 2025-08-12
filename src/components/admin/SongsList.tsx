
import { Music, Download, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  duration?: number;
}

interface SongsListProps {
  songs: Song[];
  onSongDeleted: () => void;
}

const SongsList = ({ songs, onSongDeleted }: SongsListProps) => {
  const { toast } = useToast();

  const handleDownload = async (song: Song) => {
    if (!song.file_url) {
      toast({
        title: "Error",
        description: "No audio file available for download",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(song.file_url);
      const blob = await response.blob();
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${song.artist} - ${song.title}.mp3`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast({
        title: "Success",
        description: "Song downloaded successfully!",
      });
    } catch (error) {
      console.error('Error downloading song:', error);
      toast({
        title: "Error",
        description: "Failed to download song",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (song: Song) => {
    if (!confirm(`Are you sure you want to delete "${song.title}" by ${song.artist}?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('songs')
        .delete()
        .eq('id', song.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Song deleted successfully!",
      });

      onSongDeleted();
    } catch (error) {
      console.error('Error deleting song:', error);
      toast({
        title: "Error",
        description: "Failed to delete song",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">All Songs</h3>
      {songs.length === 0 ? (
        <p className="text-gray-400">No songs added yet.</p>
      ) : (
        songs.map((song) => (
          <div key={song.id} className="bg-gray-800/30 rounded-lg p-4 flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-aurora-pink to-aurora-purple rounded-lg flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-white">{song.title}</h4>
              <p className="text-aurora-pink text-sm">{song.artist}</p>
              <p className="text-gray-400 text-xs">{song.genre}</p>
            </div>
            <div className="flex space-x-2">
              {song.file_url && (
                <button
                  onClick={() => handleDownload(song)}
                  className="p-2 bg-aurora-pink hover:bg-aurora-purple text-white rounded-lg transition-colors"
                  title="Download Song"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => handleDelete(song)}
                className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                title="Delete Song"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SongsList;
