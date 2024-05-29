import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const getSpecialistApi = async () => {
  const response = await api.get(`${apiUrl}/profile/specialist/`);
  return response.data;
};
