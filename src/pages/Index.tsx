
import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import FloatingPlayer from '../components/FloatingPlayer';
import HomePage from '../components/HomePage';
import NowPlayingPage from '../components/NowPlayingPage';
import BrowsePage from '../components/BrowsePage';
import PlaylistsPage from '../components/PlaylistsPage';
import AboutPage from '../components/AboutPage';
import AdminLogin from '../components/AdminLogin';
import AdminPanel from '../components/AdminPanel';
import YouTubeSearch from '../components/YouTubeSearch';
import { AudioProvider } from '../contexts/AudioContext';
import { AuthProvider } from '../contexts/AuthContext';
import { Settings } from 'lucide-react';

const MainApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for existing admin session on load
  useEffect(() => {
    const adminSession = localStorage.getItem('admin_session');
    if (adminSession) {
      try {
        const session = JSON.parse(adminSession);
        const loginTime = new Date(session.loginTime);
        const now = new Date();
        const hoursDiff = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setIsAdmin(true);
        } else {
          localStorage.removeItem('admin_session');
        }
      } catch (error) {
        localStorage.removeItem('admin_session');
      }
    }
  }, []);

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setShowAdminLogin(false);
    setShowAdminPanel(true);
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('admin_session');
    setIsAdmin(false);
    setShowAdminPanel(false);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'playing':
        return <NowPlayingPage />;
      case 'browse':
        return <BrowsePage />;
      case 'youtube':
        return <YouTubeSearch />;
      case 'playlists':
        return <PlaylistsPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen relative bg-background text-foreground">
      {/* Admin Button - Top Right */}
      <button
        onClick={() => isAdmin ? setShowAdminPanel(true) : setShowAdminLogin(true)}
        className="fixed top-4 right-4 z-30 p-3 bg-primary/20 hover:bg-primary/30 backdrop-blur-sm rounded-lg shadow-lg hover:scale-110 transition-all border border-primary/20"
        title={isAdmin ? "Open Admin Panel" : "Admin Login"}
      >
        <Settings className="w-5 h-5 text-primary" />
      </button>

      {/* Main Content */}
      <main className="relative z-10">
        {renderCurrentPage()}
      </main>

      {/* Navigation */}
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Floating Player */}
      <FloatingPlayer />

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLogin
          onLoginSuccess={handleAdminLogin}
          onCancel={() => setShowAdminLogin(false)}
        />
      )}

      {/* Admin Panel Modal */}
      {showAdminPanel && (
        <AdminPanel
          onLogout={handleAdminLogout}
          onClose={() => setShowAdminPanel(false)}
        />
      )}
    </div>
  );
};

const Index = () => {
  return (
    <AuthProvider>
      <AudioProvider>
        <MainApp />
      </AudioProvider>
    </AuthProvider>
  );
};

export default Index;
