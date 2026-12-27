import axios from "axios";

const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const getHistory = () =>
  axios.get("/api/history", auth()).then((r) => r.data);

export const recordHistory = (movie) =>
  axios.post("/api/history", movie, auth()).then((r) => r.data);