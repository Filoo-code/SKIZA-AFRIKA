
import { Settings, LogOut } from 'lucide-react';

interface AdminHeaderProps {
  onLogout: () => void;
  onClose: () => void;
}

const AdminHeader = ({ onLogout, onClose }: AdminHeaderProps) => {
  return (
    <div className="p-6 border-b border-gray-600">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Settings className="w-6 h-6 text-aurora-pink" />
          <h2 className="text-2xl font-bold text-white">Admin Panel</h2>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
