import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const updateLessonApi = async ({ id, lessonData }) => {
  const jsonData = lessonData.is_individual
    ? { ...lessonData, group: undefined, child: lessonData.child }
    : { ...lessonData, child: undefined, group: lessonData.group };

  const response = await api.put(`${apiUrl}/lesson/${id}/`, jsonData);
  return response.data;
};

export const createLessonApi = async (lessonData) => {
  const jsonData = lessonData.is_individual
    ? { ...lessonData, group: undefined, child: +lessonData.child || undefined }
    : { ...lessonData, child: undefined, group: +lessonData.group || undefined };

  const response = await api.post(`${apiUrl}/lesson/`, jsonData);
  return response.data;
};
