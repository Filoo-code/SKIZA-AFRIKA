
import { Music, Tags, Key, Users, User } from 'lucide-react';

interface AdminTabsProps {
  activeTab: 'songs' | 'genres' | 'password' | 'users' | 'ceo';
  onTabChange: (tab: 'songs' | 'genres' | 'password' | 'users' | 'ceo') => void;
  songCount: number;
  genreCount: number;
  userCount: number;
}

const AdminTabs = ({ activeTab, onTabChange, songCount, genreCount, userCount }: AdminTabsProps) => {
  const tabs = [
    { id: 'songs' as const, label: 'Songs', icon: Music, count: songCount },
    { id: 'genres' as const, label: 'Genres', icon: Tags, count: genreCount },
    { id: 'users' as const, label: 'Users', icon: Users, count: userCount },
    { id: 'ceo' as const, label: 'CEO Info', icon: User, count: null },
    { id: 'password' as const, label: 'Password', icon: Key, count: null },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-aurora-pink to-aurora-purple text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <tab.icon size={16} />
          <span>{tab.label}</span>
          {tab.count !== null && (
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default AdminTabs;
