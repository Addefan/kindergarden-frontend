import api from "@/services/axios.config.js";
import { apiUrlTestingSystem } from "@/services/consts.js";

export const getDashboardDataApi = async (id) => {
  const response = await api.get(`${apiUrlTestingSystem}/radarChart/`, { params: { child_id: id } });
  return response.data;
};
