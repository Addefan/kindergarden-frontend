import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getChildrenCountApi = async () => {
  const response = await api.get(`${apiUrl}/children_count`);

  return response.data;
};
