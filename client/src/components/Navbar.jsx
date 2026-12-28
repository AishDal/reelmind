import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="absolute top-0 z-20 flex w-full items-center justify-between bg-gradient-to-b from-black/80 to-transparent px-4 py-4 sm:px-8 sm:py-5">
      <Link to="/" className="text-2xl font-extrabold text-red-600 sm:text-3xl">
        ReelMind
      </Link>

      <div className="flex items-center gap-3 text-sm sm:gap-6">
        <Link to="/" className="hidden hover:text-zinc-300 sm:inline">Home</Link>

        <Link to="/search" aria-label="Search" className="hover:text-zinc-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </Link>

        <Link to="/recommend" className="hover:text-zinc-300">AI Picks</Link>
        <Link to="/my-list" className="hover:text-zinc-300">My List</Link>

        {user ? (
          <>
            <span className="hidden text-zinc-400 md:inline">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="rounded bg-zinc-800 px-3 py-1.5 hover:bg-zinc-700"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="rounded bg-red-600 px-3 py-1.5 hover:bg-red-700">
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}