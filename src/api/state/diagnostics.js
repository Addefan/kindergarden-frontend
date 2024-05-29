import api from "@/services/axios.config.js";
import { apiUrlTestingSystem } from "@/services/consts.js";

export const getDiagnosticsApi = async () => {
  const response = await api.get(`${apiUrlTestingSystem}/diagnostics/`);
  return response.data;
};
