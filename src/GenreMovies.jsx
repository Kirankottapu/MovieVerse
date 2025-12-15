import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "84d44881"; // OMDb API

function GenreMovies() {
  const { genreName } = useParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        // Using OMDb search query: movies by genre keyword
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${genreName}`);
        const data = await res.json();
        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      } catch (err) {
        console.error("Error fetching genre movies:", err);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, [genreName]);

  if (loading) return <p className="text-center mt-10 text-xl text-white">Loading movies...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-20">
      <h1 className="text-3xl font-bold mb-6 text-center capitalize">
        {genreName} Movies
      </h1>

      {movies.length === 0 ? (
        <p className="text-center text-lg">No movies found for {genreName} 😔</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <Link key={movie.imdbID} to={`/movie/${movie.imdbID}`}>
              <div className="glass rounded-xl overflow-hidden hover:scale-105 transition shadow-lg border border-white/20">
                <img
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
                  alt={movie.Title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="p-3 bg-gray-800 bg-opacity-60">
                  <h3 className="font-semibold">{movie.Title}</h3>
                  <p className="text-gray-300 text-sm">{movie.Year}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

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

export default GenreMovies;
