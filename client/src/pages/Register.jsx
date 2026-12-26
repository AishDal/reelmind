import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg bg-zinc-900 p-8">
        <h1 className="text-2xl font-bold">Create account</h1>
        {error && <p className="rounded bg-red-900/50 p-2 text-sm text-red-300">{error}</p>}
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
        />
        <input
          type="password"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full rounded bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-red-600 p-3 font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {busy ? "Creating..." : "Create account"}
        </button>
        <p className="text-sm text-zinc-400">
          Already have an account? <Link to="/login" className="text-white underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
}