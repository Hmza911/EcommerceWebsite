import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", // JSON Server URL
  headers: { "Cache-Control": "no-cache" }, // prevent caching
});

export default api;
