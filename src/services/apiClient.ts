import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://www.freetogame.com/api",
  timeout: 15_000,
  headers: { Accept: "application/json" },
});

export default apiClient;
