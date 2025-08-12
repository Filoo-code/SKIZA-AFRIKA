
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import AdminHeader from './admin/AdminHeader';
import AdminTabs from './admin/AdminTabs';
import AddSongForm from './admin/AddSongForm';
import SongsList from './admin/SongsList';
import AddGenreForm from './admin/AddGenreForm';
import GenresList from './admin/GenresList';
import PasswordChangeForm from './admin/PasswordChangeForm';
import UsersPanel from './admin/UsersPanel';
import CeoInfoForm from './admin/CeoInfoForm';

interface AdminPanelProps {
  onLogout: () => void;
  onClose: () => void;
}

interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  file_url?: string;
  cover_url?: string;
  duration?: number;
}

interface Genre {
  id: string;
  name: string;
  description?: string;
}

const AdminPanel = ({ onLogout, onClose }: AdminPanelProps) => {
  const [activeTab, setActiveTab] = useState<'songs' | 'genres' | 'password' | 'users' | 'ceo'>('songs');
  const [songs, setSongs] = useState<Song[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch songs and genres
      const [songsResponse, genresResponse] = await Promise.all([
        supabase.from('songs').select('*').order('created_at', { ascending: false }),
        supabase.from('genres').select('*').order('name'),
      ]);

      if (songsResponse.data) setSongs(songsResponse.data);
      if (genresResponse.data) setGenres(genresResponse.data);

      // Fetch user count using the function
      try {
        const { data: userCountData, error: userCountError } = await supabase
          .rpc('get_total_users' as any);
        
        if (userCountError) {
          console.error('Error fetching user count:', userCountError);
          setUserCount(0);
        } else {
          setUserCount(userCountData || 0);
        }
      } catch (error) {
        console.error('Error calling get_total_users function:', error);
        setUserCount(0);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="glass-effect rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <AdminHeader onLogout={onLogout} onClose={onClose} />
        
        <div className="p-6 border-b border-gray-600">
          <AdminTabs 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            songCount={songs.length}
            genreCount={genres.length}
            userCount={userCount}
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {activeTab === 'songs' && (
            <div className="space-y-6">
              <AddSongForm genres={genres} onSongAdded={fetchData} />
              <SongsList songs={songs} onSongDeleted={fetchData} />
            </div>
          )}

          {activeTab === 'genres' && (
            <div className="space-y-6">
              <AddGenreForm onGenreAdded={fetchData} />
              <GenresList genres={genres} onGenreDeleted={fetchData} />
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <UsersPanel userCount={userCount} />
            </div>
          )}

          {activeTab === 'ceo' && (
            <div className="space-y-6">
              <CeoInfoForm />
            </div>
          )}

          {activeTab === 'password' && (
            <div className="space-y-6">
              <PasswordChangeForm />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
