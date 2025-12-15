import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import MovieDetails from "./MovieDetails";
import Favourites from "./Favourites";
import Trending from "./Trending";
import Genre from "./Genre";
import GenreMovies from "./GenreMovies";
import Footer from "./Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/genre" element={<Genre />} />
          <Route path="/genre/:genreName" element={<GenreMovies />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
