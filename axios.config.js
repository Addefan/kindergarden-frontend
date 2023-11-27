import {apiUrl} from "./hooks/utils";
import axios from "axios";

const api = axios.create({
  baseURL: apiUrl,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined" ? window.localStorage.getItem('accessToken') : ""
    config.headers["Authorization"] = `Token ${token}`;
    return config;
  }
)

export default api;
