import axios from "axios";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
});

const cache = new Map();
const TTL = 5 * 60 * 1000;

export async function tmdbGet(path, params = {}) {
  const key = path + JSON.stringify(params);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.time < TTL) return hit.data;

  const { data } = await tmdb.get(path, { params });
  cache.set(key, { data, time: Date.now() });
  return data;
}