
interface Genre {
  id: string;
  name: string;
  description?: string;
}

interface ExploreGenresProps {
  genres: Genre[];
  onGenreSelect?: (genreName: string) => void;
}

const ExploreGenres = ({ genres, onGenreSelect }: ExploreGenresProps) => {
  if (genres.length === 0) return null;

  const handleGenreClick = (genreName: string) => {
    if (onGenreSelect) {
      onGenreSelect(genreName);
    }
  };

  return (
    <section className="mx-4">
      <h2 className="text-2xl font-bold text-white mb-6">Explore Genres</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {genres.map((genre) => (
          <div 
            key={genre.id} 
            className="genre-card cursor-pointer group hover:scale-105 transition-transform"
            onClick={() => handleGenreClick(genre.name)}
          >
            <div className="h-20 bg-gradient-to-br from-earth-terracotta to-earth-gold rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-aurora-pink/30 to-aurora-purple/30 group-hover:opacity-100 opacity-70 transition-opacity"></div>
              <span className="text-white font-bold text-sm relative z-10">{genre.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreGenres;
