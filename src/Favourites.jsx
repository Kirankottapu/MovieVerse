import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  // Load favourites from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(data);
  }, []);

  // Check if movie is in favourites
  const isFavourite = (movie) =>
    favourites.some((m) => (m.imdbID || m.id) === (movie.imdbID || movie.id));

  // Toggle favourite
  const toggleFavourite = (movie) => {
    let updated;
    if (isFavourite(movie)) {
      updated = favourites.filter(
        (m) => (m.imdbID || m.id) !== (movie.imdbID || movie.id)
      );
    } else {
      updated = [...favourites, movie];
    }
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  // Normalize movie data (handles both OMDb and TMDB)
  const getMovieData = (movie) => {
    const poster =
      movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/300";

    const title = movie.Title || movie.title || "No title";
    const year =
      movie.Year || (movie.release_date ? movie.release_date.split("-")[0] : "N/A");
    const id = movie.imdbID || movie.id;
    const rating = movie.imdbRating || movie.vote_average;
    const plot = movie.Plot || movie.overview || "No summary available.";

    return { poster, title, year, id, rating, plot };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-4 sm:p-6 md:p-10">
      <div className="pt-28">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-white/20">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">⭐ Your Favourites</h1>

          {favourites.length === 0 ? (
            <p className="text-gray-300 text-lg sm:text-xl">No favourites yet 😔</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-4">
              {favourites.map((movie) => {
                const { poster, title, year, id, rating, plot } = getMovieData(movie);

                return (
                  <Link key={id} to={`/movie/${id}`}>
                    <div className="relative glass rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 border border-white/20 shadow-lg">

                      {/* Favourite button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavourite(movie);
                        }}
                        className={`absolute top-2 left-2 px-3 py-1 rounded-lg font-semibold z-10 transition transform 
                          ${isFavourite(movie)
                            ? "bg-yellow-400 text-black hover:scale-125"
                            : "bg-gray-700 text-white hover:bg-yellow-400 hover:text-black hover:scale-125"}`}
                      >
                        {isFavourite(movie) ? "⭐" : "☆"}
                      </button>

                      {/* Poster */}
                      <img
                        src={poster}
                        alt={title}
                        className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-lg"
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-white text-center text-sm sm:text-base">
                        {plot}
                      </div>

                      {/* Title & Year */}
                      <div className="p-3 sm:p-4 bg-gray-800 bg-opacity-60">
                        <h3 className="font-semibold text-sm sm:text-base">{title}</h3>
                        <p className="text-gray-300 text-xs sm:text-sm">{year}</p>
                      </div>

                      {/* Rating */}
                      {rating && (
                        <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded font-bold text-sm sm:text-base">
                          ⭐ {rating}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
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

export default Favourites;
