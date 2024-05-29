import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getAllConsultationsDiagnosticsApi = async () => {
  const response = await api.get(`${apiUrl}/appointments`);

  return response.data;
};

export const getSpecialistsConsultationsDiagnosticsApi = async ({ specialistId }) => {
  const response = await api.get(`${apiUrl}/appointments`, {
    params: {
      specialist: specialistId,
    },
  });

  return response.data;
};
