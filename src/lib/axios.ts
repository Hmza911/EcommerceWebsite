import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", // 
  headers: { "Cache-Control": "no-cache" }, // 
});

export default api;
