import axios from "axios";

const apiKey = import.meta.env.VITE_RAWG_API_KEY;

const apiClient = axios.create({
  baseURL: "https://api.rawg.io/api",
  timeout: 12_000,
  params: apiKey ? { key: apiKey } : undefined,
});

export default apiClient;
