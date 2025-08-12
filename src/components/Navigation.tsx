
import { Music, Play, Headphones, BookAudio, Volume, Search } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation = ({ currentPage, onPageChange }: NavigationProps) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Music },
    { id: 'playing', label: 'Playing', icon: Play },
    { id: 'browse', label: 'Browse', icon: BookAudio },
    { id: 'youtube', label: 'YouTube', icon: Search },
    { id: 'playlists', label: 'Lists', icon: Headphones },
    { id: 'about', label: 'About', icon: Volume },
  ];

  return (
    <nav className="fixed bottom-20 left-0 right-0 z-40">
      <div className="glass-effect rounded-full mx-4 px-4 py-2">
        <div className="flex justify-around items-center">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onPageChange(id)}
              className={`nav-item ${currentPage === id ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
