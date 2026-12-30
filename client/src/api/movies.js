import axios from "axios";

const api = axios.create({ baseURL: `${import.meta.env.VITE_API_URL || ""}/api` });

export const getTrending = () => api.get("/movies/trending").then((r) => r.data.results);
export const getTopRated = () => api.get("/movies/top-rated").then((r) => r.data.results);
export const getByGenre = (id) => api.get(`/movies/genre/${id}`).then((r) => r.data.results);
export const getMovie = (id) => api.get(`/movies/${id}`).then((r) => r.data);
export const searchMovies = (q) =>
  api.get("/movies/search", { params: { q } }).then((r) => r.data.results);