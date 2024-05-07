import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const updateHomeworkApi = async ({ id, lessonId, homeworkData }) => {
  return await api.put(`${apiUrl}/homeWork/${id}/`, { ...homeworkData, lesson: lessonId });
};

export const createHomeworkApi = async ({ lessonId, homeworkData }) => {
  return await api.post(`${apiUrl}/homeWork/`, {
    ...homeworkData,
    lesson: lessonId,
  });
};
