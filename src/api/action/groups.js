import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const createVisitApi = async (data) => {
  const response = await api.post(`${apiUrl}/groupVisits/`, data);
  return response.data;
};

export const updateVisitApi = async (visitId, data) => {
  const response = await api.patch(`${apiUrl}/groupVisits/${visitId}/`, data);
  return response.data;
};

export const deleteVisitApi = async (visitId) => {
  const response = await api.delete(`${apiUrl}/groupVisits/${visitId}/`);
  return response.data;
};
