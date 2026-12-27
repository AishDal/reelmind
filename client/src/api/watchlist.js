import axios from "axios";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const getWatchlist = () =>
  axios.get("/api/watchlist", auth()).then((r) => r.data);

export const addToWatchlist = (movie) =>
  axios.post("/api/watchlist", movie, auth()).then((r) => r.data);

export const removeFromWatchlist = (tmdbId) =>
  axios.delete(`/api/watchlist/${tmdbId}`, auth()).then((r) => r.data);