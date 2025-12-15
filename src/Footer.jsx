import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold p-3 rounded-lg shadow-lg">
          🎬 MovieVerse
        </div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-4 text-center md:text-left">
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/favourites" className="hover:text-yellow-400 transition">Favourites</Link>
          <Link to="/trending" className="hover:text-yellow-400 transition">Trending</Link>
          <Link to="/genre" className="hover:text-yellow-400 transition">Genre</Link>
        </div>

        {/* Social / Credits */}
        <div className="text-center md:text-right text-sm text-gray-300 space-y-1">
          <div>&copy; {new Date().getFullYear()} MovieVerse. All rights reserved.</div>
          <div>Developed by Kiran Kumar Kottapu</div>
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
        }
      `}</style>
    </footer>
  );
}

export default Footer;
