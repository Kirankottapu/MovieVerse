import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white">
          🎬MovieVerse
        </Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-white">
          <Link to="/" className="hover:text-blue-500">Home</Link>
          <Link to="/favourites" className="hover:text-blue-500">Favourites</Link>
          <Link to="/trending" className="hover:text-blue-500">Trending</Link>
          <Link to="/genre" className="hover:text-blue-500">Genre</Link>
        </div>
        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-gray-800 dark:text-white focus:outline-none ">
            ☰
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-2 pt-2 pb-3 space-y-1 text-white">
          <Link to="/" className="block py-1 hover:text-blue-500">Home</Link>
          <Link to="/favourites" className="block py-1 hover:text-blue-500">Favourites</Link>
          <Link to="/trending" className="block py-1 hover:text-blue-500">Trending</Link>
          <Link to="/genre" className="block py-1 hover:text-blue-500">Genre</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
