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

export const getLessonApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/lesson/${id}/`);
  return response.data;
};

export const getEducationalAreasApi = async () => {
  const response = await api.get(`${apiUrl}/educationalArea/`);
  return response.data;
};

export const getOODApi = async ({ lessonId }) => {
  const response = await api.get(`${apiUrl}/lesson/${lessonId}/educational_activities/`);
  return response.data;
};
