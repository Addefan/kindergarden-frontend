import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const updatePrimaryDiagnosticsTimeSelectApi = async ({ diagnosticId, data }) => {
  const response = await api.put(`${apiUrl}/primaryDiagnostics/${diagnosticId}/`, data);

  return response.data;
};
