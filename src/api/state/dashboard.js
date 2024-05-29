import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getDashboardDataApi = async (id) => {
  const response = await api.get(`${apiUrl}/dashboard/`, { params: { child_id: id } });
  return response.data;
};
