import axios from "axios";
import { apiHost } from "@/services/consts.js";

const api = axios.create({
  baseURL: apiHost,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export default api;
