
import { Play } from 'lucide-react';

interface HeroSectionProps {
  onStartListening: () => void;
}

const HeroSection = ({ onStartListening }: HeroSectionProps) => {
  return (
    <div className="relative mb-12 mx-4">
      <div className="glass-panel rounded-3xl p-8 text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-4">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            SKIZA AFRIKA
          </span>
        </h1>
        <p className="text-xl text-blue-600 dark:text-blue-400 mb-4">Global Music, African Soul</p>
        <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
          Born from African musical heritage, now celebrating sounds from every corner of the world. 
          From Afrobeats to K-Pop, from Jazz to Electronic - experience music without borders.
        </p>
        <button 
          className="simple-button"
          onClick={onStartListening}
        >
          <Play size={20} className="inline mr-2" />
          Start Listening
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
