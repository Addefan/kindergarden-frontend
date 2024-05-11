import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const createSpecialistApi = async ({ hasData, data }) => {
  let response;
  if (hasData) {
    response = await api.patch(`${apiUrl}/profile/specialist/`, data);
  } else {
    response = await api.post(`${apiUrl}/profile/specialist/`, data);
  }
  return response.data;
};
