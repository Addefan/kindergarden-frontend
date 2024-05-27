import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const createFeedbackApi = async (data) => {
  const response = await api.post(`${apiUrl}/feedback/`, data);
  return response.data;
};
