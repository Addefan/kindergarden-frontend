import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getAllLessonsApi = async () => {
  const response = await api.get(`${apiUrl}/lessons`);
  return response.data;
};

export const getLessonsApi = async () => {
  const response = await api.get(`${apiUrl}/lesson/`);
  return { lessons: response.data };
};
