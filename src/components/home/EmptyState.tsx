
import { Music } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="mx-4 text-center">
      <div className="glass-effect rounded-xl p-8">
        <Music className="w-16 h-16 text-aurora-pink mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">No Songs Yet</h3>
        <p className="text-gray-300">Start by adding some songs through the admin panel!</p>
      </div>
    </div>
  );
};

export default EmptyState;
