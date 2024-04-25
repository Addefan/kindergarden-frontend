import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getFeedbacksApi = async ({ page, child }) => {
  const response = await api.get(`${apiUrl}/feedback/`, { params: { page_size: 5, page, child } });
  return response.data;
};
