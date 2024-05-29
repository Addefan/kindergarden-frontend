import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const updateParentApi = async ({ role, values }) => {
  const response = await api.put(`${apiUrl}/parents/${role}/`, values);
  return response.data;
};
