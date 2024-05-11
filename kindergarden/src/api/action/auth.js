import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";
import axios from "axios";

export const loginApi = async ({ email, password }) => {
  const response = await axios.post(`${apiUrl}/auth/login/`, { email, password });
  return response.data;
};

export const logoutApi = async () => {
  const response = await api.post(`${apiUrl}/auth/logout/`);
  return response.data;
};
