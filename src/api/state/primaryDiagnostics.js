import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const getPrimaryDiagnosticsApi = async () => {
  const response = await api.get(`${apiUrl}/primaryDiagnostics/`);

  return response.data;
};

export const getSpecialistAvailableTimesApi = async ({ specialistId }) => {
  const response = await api.get(`${apiUrl}/primaryDiagnostics/specialistAvailableTimes/${specialistId}`);

  return response.data;
};
