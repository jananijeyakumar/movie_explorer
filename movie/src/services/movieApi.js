
import axios from "axios";

const api = axios.create({
  baseURL: "https://v3-cinemeta.strem.io",
  timeout: 15000,
});

export default api;
