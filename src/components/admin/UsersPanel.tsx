
import { Users, UserCheck, Calendar } from 'lucide-react';

interface UsersPanelProps {
  userCount: number;
}

const UsersPanel = ({ userCount }: UsersPanelProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-aurora-pink rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{userCount}</h3>
              <p className="text-gray-400">Total Users</p>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">-</h3>
              <p className="text-gray-400">Active Users</p>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">-</h3>
              <p className="text-gray-400">New This Week</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">User Analytics</h3>
        <div className="text-center py-8">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-400">
            Detailed user analytics and management features will be available soon.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UsersPanel;
