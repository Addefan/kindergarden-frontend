import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const getProfileApi = async (token) => {
  const response = await api.get(`${apiUrl}/profile/`, { headers: { Authorization: `Token ${token}` } });
  return response.data;
};
