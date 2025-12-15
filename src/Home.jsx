import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const moods = [
  { name: "Action", keyword: "action" },
  { name: "Comedy", keyword: "comedy" },
  { name: "Horror", keyword: "horror" },
  { name: "Thriller", keyword: "thriller" },
  { name: "Drama", keyword: "drama" },
  { name: "Documentary", keyword: "documentary" },
];

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [activeMood, setActiveMood] = useState(moods[0].keyword); // Default mood
  const API_KEY = "84d44881";

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });

  const normalizeMovie = (movie) => ({
    id: movie.imdbID || movie.id,
    title: movie.Title || movie.title,
    poster: movie.Poster || movie.poster_path,
    year: movie.Year || movie.release_date,
    rating: movie.imdbRating || movie.vote_average,
    plot: movie.Plot || movie.overview,
  });

  const searchMovies = async (searchQuery = "") => {
    const q = searchQuery || query || activeMood; // Default to active mood
    if (!q.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${q}`);
      const data = await res.json();

      if (data.Response === "True") {
        // Normalize each movie for consistent favourites handling
        const normalized = data.Search.map(normalizeMovie);
        setMovies(normalized);
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
      setMovies([]);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  useEffect(() => {
    searchMovies(activeMood); // Load default mood movies
  }, []);

  const isFavourite = (movie) => {
    return favourites.some((fav) => fav.id === movie.id);
  };

  const toggleFavourite = (movie) => {
    let updated;
    if (isFavourite(movie)) {
      updated = favourites.filter((fav) => fav.id !== movie.id);
    } else {
      updated = [...favourites, movie];
    }
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen pb-10">
      {/* Sticky Search + Mood Container */}
      <div className="top-0 z-50 bg-gray-900 bg-opacity-95 backdrop-blur-md p-4 sm:p-6 md:p-24 shadow-md">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-9 sm:gap-0">
          <input
            type="text"
            placeholder="Search movies..."
            className="w-full sm:w-1/2 p-3 rounded-lg text-white glass focus:outline-none"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!e.target.value.trim()) {
                setSearched(false);
                setMovies([]);
              }
            }}
          />
          <button
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500 transition w-full sm:w-auto"
            onClick={() => searchMovies()}
          >
            Search
          </button>
        </div>

        {/* Explore by Mood */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold mb-8">🎭 Explore by Mood</h2>
          <div className="flex justify-center gap-4 overflow-x-auto pb-2 text-center">
            {moods.map((mood) => (
              <div
                key={mood.keyword}
                className={`min-w-[120px] sm:min-w-[140px] md:min-w-[160px] glass rounded-xl flex-shrink-0 cursor-pointer hover:scale-105 transition shadow-lg p-4 text-center font-semibold ${
                  activeMood === mood.keyword
                    ? "bg-yellow-400 text-black scale-105"
                    : ""
                }`}
                onClick={() => {
                  setActiveMood(mood.keyword);
                  searchMovies(mood.keyword);
                }}
              >
                {mood.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && <p className="text-center text-xl mt-6">Loading...</p>}

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-4 sm:px-6 md:px-8">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div
              key={movie.id}
              className="glass rounded-xl overflow-hidden relative hover:scale-105 transition-transform duration-300"
            >
              {/* Favourite Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavourite(movie);
                }}
                className={`absolute top-2 left-2 px-3 py-1 rounded-lg font-semibold hover:scale-110 transition z-10 ${
                  isFavourite(movie)
                    ? "bg-yellow-400 text-black"
                    : "bg-gray-700 text-white hover:bg-yellow-400 hover:text-black"
                }`}
              >
                {isFavourite(movie) ? "⭐" : "☆"}
              </button>

              {/* Link wrapping image, overlay, title */}
              <Link to={`/movie/${movie.id}`}>
                <img
                  src={movie.poster !== "N/A" ? movie.poster : "https://via.placeholder.com/300"}
                  alt={movie.title}
                  className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
                />

                {/* Rating badge */}
                <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded font-bold text-sm sm:text-base">
                  ⭐ {movie.rating || "N/A"}
                </div>

                {/* Hover summary overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 hover:opacity-100 transition-opacity p-4 flex items-center justify-center text-white text-center text-sm sm:text-base">
                  {movie.plot || "No summary available."}
                </div>

                {/* Title & Year */}
                <div className="p-3 bg-gray-800 bg-opacity-60">
                  <h3 className="font-semibold text-sm sm:text-base">{movie.title}</h3>
                  <p className="text-gray-300 text-xs sm:text-sm">{movie.year}</p>
                </div>
              </Link>
            </div>
          ))
        ) : (
          !loading &&
          searched && (
            <p className="text-center text-xl col-span-full mt-6">No movies found 😔</p>
          )
        )}
      </div>

      <style>{`
        .glass {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 15px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}

export default Home;
