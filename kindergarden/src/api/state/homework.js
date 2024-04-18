import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getTasksApi = async ({ group, year, month }) => {
  const response = await api.get(`${apiUrl}/groupTasks/`, { params: { group, date__year: year, date__month: month } });
  return response.data.results;
};
