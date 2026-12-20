
import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://binbridge.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
