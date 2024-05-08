import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getEventsApi = async (childId, start, finish) => {
  const response = await api.get(`${apiUrl}/courseEvents/`, {
    params: {
      course__attenders: childId,
      start__date__gte: start,
      end__date__lte: finish,
    },
  });
  return response.data.results;
};

export const getCoursesApi = async () => {
  const response = await api.get(`${apiUrl}/courses/`);
  return response.data.results;
};
