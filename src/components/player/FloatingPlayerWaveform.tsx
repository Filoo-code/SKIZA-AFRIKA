
interface FloatingPlayerWaveformProps {
  isPlaying: boolean;
}

const FloatingPlayerWaveform = ({ isPlaying }: FloatingPlayerWaveformProps) => {
  return (
    <div className="hidden md:flex items-center space-x-1">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="waveform-bar w-1"
          style={{
            height: `${Math.random() * 20 + 10}px`,
            animationDelay: `${i * 0.1}s`,
            animationPlayState: isPlaying ? 'running' : 'paused'
          }}
        />
      ))}
    </div>
  );
};

export default FloatingPlayerWaveform;
