import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_KEY = "84d44881";

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movie details:", err);
        alert("Failed to fetch movie details.");
      } finally {
        setLoading(false);
      }
    }
    fetchMovie();
  }, [id]);

  if (loading) return <p className="text-center mt-10 text-xl">Loading details...</p>;
  if (!movie) return <p className="text-center mt-10 text-xl">Movie not found 😔</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 md:p-20">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center">
        {movie.Title}
      </h1>

      <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-start">
        {/* Poster */}
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
          alt={movie.Title}
          className="w-full sm:w-64 md:w-72 lg:w-80 rounded-xl shadow-lg glass p-1"
        />

        {/* Details */}
        <div className="glass p-4 sm:p-6 md:p-8 rounded-xl shadow-lg space-y-2 sm:space-y-3 md:space-y-4 max-w-full md:max-w-lg">
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
          <p><strong>Language:</strong> {movie.Language}</p>
        </div>
      </div>

      {/* Glassmorphism CSS */}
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

export default MovieDetails;
