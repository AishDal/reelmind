import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-gradient-to-b from-black/90 to-transparent px-6 py-4">
      <Link to="/" className="text-2xl font-extrabold tracking-wide text-red-600">ReelMind</Link>
      <div className="flex gap-6 text-sm text-gray-300">
        <Link to="/" className="hover:text-white">Home</Link>
        <Link to="/recommend" className="hover:text-white">AI Picks</Link>
        <Link to="/my-list" className="hover:text-white">My List</Link>
      </div>
    </nav>
  );
}