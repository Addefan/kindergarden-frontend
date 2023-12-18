import axios from "axios";
import { apiHost } from "./hooks/utils";

const api = axios.create({
  baseURL: apiHost,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "";
  config.headers.Authorization = `Token ${token}`;
  return config;
});

export default api;
