import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getTasksApi = async ({ group, year, month }) => {
  const response = await api.get(`${apiUrl}/groupTasks/`, { params: { group, date__year: year, date__month: month } });
  return response.data.results;
};

export const getTaskApi = async ({ date, group }) => {
  const response = await api.get(`${apiUrl}/groupTasks/`, { params: { group, date } });
  return response.data.results;
};

export const getHomeworksApi = async () => {
  const response = await api.get(`${apiUrl}/homeWork/`);
  return response.data;
};

export const getHomeworkApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/homeWork/${id}`);
  return { homework: response.data };
};
