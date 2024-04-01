import axios from "axios";
import { apiHost } from "@/services/consts.js";

const api = axios.create({
  baseURL: apiHost,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  // TODO: get token from AuthContext (create react component wrapper for interceptors)
  const token = window.localStorage.getItem("accessToken");
  config.headers.Authorization = `Token ${token}`;
  return config;
});

export default api;
