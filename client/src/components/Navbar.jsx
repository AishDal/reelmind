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
    <nav className="absolute top-0 z-20 flex w-full items-center justify-between px-8 py-5 bg-gradient-to-b from-black/80 to-transparent">
      <Link to="/" className="text-3xl font-extrabold text-red-600">
        ReelMind
      </Link>

      <div className="flex items-center gap-6 text-sm">
        <Link to="/" className="hover:text-zinc-300">Home</Link>
        <Link to="/" className="hover:text-zinc-300">AI Picks</Link>
        <Link to="/my-list" className="hover:text-zinc-300">My List</Link>

        {user ? (
          <>
            <span className="text-zinc-400">Hi, {user.name}</span>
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