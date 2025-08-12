
import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

// Use the same Playlist interface as PlaylistsPage to avoid type conflicts
interface Playlist {
  id: string;
  name: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  song_count?: number;
}

interface PlaylistManagerProps {
  onPlaylistSelect?: (playlist: Playlist) => void;
}

const PlaylistManager = ({ onPlaylistSelect }: PlaylistManagerProps) => {
  const { user } = useAuth();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchPlaylists();
    }
  }, [user]);

  const fetchPlaylists = async () => {
    setLoading(true);
    // For now, we'll use mock data since the playlists table doesn't exist yet
    // This would be replaced with actual Supabase query once the table is created
    const mockPlaylists: Playlist[] = [
      {
        id: '1',
        name: 'My Favorites',
        description: 'My favorite African tracks',
        is_public: false,
        created_at: new Date().toISOString(),
        song_count: 5
      },
      {
        id: '2',
        name: 'Workout Mix',
        description: 'High energy African beats',
        is_public: true,
        created_at: new Date().toISOString(),
        song_count: 12
      }
    ];
    
    setPlaylists(mockPlaylists);
    setLoading(false);
  };

  const createPlaylist = async (name: string) => {
    if (!user || !name.trim()) return;
    
    // Mock playlist creation - would be replaced with actual Supabase insert
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name: name.trim(),
      description: '',
      is_public: false,
      created_at: new Date().toISOString(),
      song_count: 0
    };

    setPlaylists(prev => [newPlaylist, ...prev]);
    setNewPlaylistName('');
  };

  const handlePlaylistClick = (playlist: Playlist) => {
    if (onPlaylistSelect) {
      onPlaylistSelect(playlist);
    }
  };

  return (
    <div className="space-y-6">
      {/* Playlist Creation */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Create New Playlist</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Playlist name"
            value={newPlaylistName}
            onChange={(e) => setNewPlaylistName(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
            onKeyPress={(e) => e.key === 'Enter' && createPlaylist(newPlaylistName)}
          />
          <button 
            onClick={() => createPlaylist(newPlaylistName)} 
            disabled={!newPlaylistName.trim()}
            className="afro-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create
          </button>
        </div>
      </div>

      {/* Playlist List */}
      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Your Playlists</h3>
        {loading ? (
          <div className="text-center py-8">
            <div className="text-white/60">Loading playlists...</div>
          </div>
        ) : playlists.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-white/60">No playlists yet. Create your first playlist above!</div>
          </div>
        ) : (
          <div className="space-y-3">
            {playlists.map((playlist) => (
              <div 
                key={playlist.id} 
                className="p-4 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-all duration-200 group"
                onClick={() => handlePlaylistClick(playlist)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium group-hover:text-purple-300 transition-colors">
                      {playlist.name}
                    </h4>
                    {playlist.description && (
                      <p className="text-white/60 text-sm mt-1">{playlist.description}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-white/50">
                      <span>{playlist.song_count || 0} songs</span>
                      <span>{playlist.is_public ? 'Public' : 'Private'}</span>
                    </div>
                  </div>
                  <div className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaylistManager;
