import { useAuth } from "../context/AuthContext";

export default function MyList() {
  const { user } = useAuth();

  return (
    <div className="px-8 pt-28">
      <h1 className="text-3xl font-bold">{user.name}'s List</h1>
      <p className="mt-2 text-zinc-400">Your saved movies will appear here.</p>
    </div>
  );
}