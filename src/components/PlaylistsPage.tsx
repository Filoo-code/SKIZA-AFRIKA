
import { useState } from 'react';
import { Music, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import PlaylistManager from './playlists/PlaylistManager';
import AuthModal from './auth/AuthModal';

// Consistent Playlist interface used across components
interface Playlist {
  id: string;
  name: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  song_count?: number;
}

const PlaylistsPage = () => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, loading } = useAuth();

  const handlePlaylistSelect = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    console.log('Selected playlist:', playlist);
    // TODO: Navigate to playlist detail view
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-32 pt-8 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pb-32 pt-8">
        <div className="mx-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black mb-4">
              <span className="afro-text-gradient">YOUR LISTS</span>
            </h1>
            <p className="text-gray-300 mb-6">Organize your favorite African rhythms</p>
          </div>

          <div className="text-center">
            <div className="glass-effect rounded-xl p-8">
              <LogIn className="w-16 h-16 text-aurora-pink mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Sign In Required</h3>
              <p className="text-gray-300 mb-6">Sign in to create and manage your playlists</p>
              <button
                onClick={() => setShowAuthModal(true)}
                className="afro-button"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>

        {showAuthModal && (
          <AuthModal onClose={() => setShowAuthModal(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 pt-8">
      <div className="mx-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black mb-4">
            <span className="afro-text-gradient">YOUR LISTS</span>
          </h1>
          <p className="text-gray-300 mb-6">Organize your favorite African rhythms</p>
        </div>

        <PlaylistManager onPlaylistSelect={handlePlaylistSelect} />
        
        {selectedPlaylist && (
          <div className="mt-6 glass-effect rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">
              Selected: {selectedPlaylist.name}
            </h3>
            <p className="text-white/60 text-sm">
              {selectedPlaylist.description || 'No description'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistsPage;
