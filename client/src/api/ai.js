import axios from "axios";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const recommend = (prompt) =>
  axios.post("/api/ai/recommend", { prompt }, auth()).then((r) => r.data);

export const explainMovie = (movieId) =>
  axios.post("/api/ai/explain", { movieId }, auth()).then((r) => r.data);