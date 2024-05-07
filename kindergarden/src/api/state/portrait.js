import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getPortraitApi = async () => {
  const response = await api.get(`${apiUrl}/tests/portrait/`);
  return response.data;
};
