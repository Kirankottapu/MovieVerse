import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const TMDB_API_KEY = "9dea9994298733d6c892d64744b3ca1e";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function Trending() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/day?api_key=${TMDB_API_KEY}`
        );
        const data = await res.json();
        if (data.results) setMovies(data.results);
        else setMovies([]);
      } catch (error) {
        console.error("Error fetching trending:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  const isFavourite = (m) => favourites.some((fav) => fav.id === m.id);

  const toggleFavourite = (movie) => {
    let updated;
    if (isFavourite(movie)) updated = favourites.filter((fav) => fav.id !== movie.id);
    else updated = [...favourites, movie];
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  if (loading) return <div className="text-white p-6">Loading trending movies...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-4 sm:p-6 md:p-10">
      <div className="pt-28">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">🔥 Trending Movies</h1>

        {movies.length === 0 ? (
          <p className="text-center text-lg sm:text-xl">No trending movies found 😔</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-4">
            {movies.map((movie) => (
              <Link key={movie.id} to={`/movie/${movie.id}`}>
                <div className="relative glass rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 border border-white/20 shadow-lg">

                  {/* Favourite button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavourite(movie);
                    }}
                    className={`absolute top-2 left-2 px-3 py-1 rounded-lg font-semibold z-10 transition transform ${
                      isFavourite(movie)
                        ? "bg-yellow-400 text-black hover:scale-125"
                        : "bg-gray-700 text-white hover:bg-yellow-400 hover:text-black hover:scale-125"
                    }`}
                  >
                    {isFavourite(movie) ? "⭐" : "☆"}
                  </button>

                  {/* Poster */}
                  {movie.poster_path ? (
                    <img
                      src={`${IMAGE_BASE}${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96 bg-gray-800 flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-white text-center text-sm sm:text-base">
                    {movie.overview || "No summary available."}
                  </div>

                  {/* Title & Release date */}
                  <div className="p-3 sm:p-4 bg-gray-800 bg-opacity-60">
                    <h3 className="font-semibold text-sm sm:text-base">{movie.title}</h3>
                    <p className="text-gray-300 text-xs sm:text-sm">{movie.release_date}</p>
                  </div>

                  {/* Rating badge */}
                  {movie.vote_average !== undefined && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded font-bold text-sm sm:text-base">
                      ⭐ {movie.vote_average}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 15px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .glass:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
}

export default Trending;
