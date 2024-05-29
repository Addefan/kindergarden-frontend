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

export const getCourseTaskApi = async ({ event }) => {
  const response = await api.get(`${apiUrl}/courseTasks/`, { params: { course_event: event } });
  return response.data.results;
};

export const getCourseEventsByCourseIdApi = async (courseId) => {
  const response = await api.get(`${apiUrl}/courseEvents/`, { params: { course: courseId } });
  return response.data.results;
};

export const getCourseEventsApi = async (courseId, start, finish) => {
  const response = await api.get(`${apiUrl}/courseEvents/`, {
    params: { course: courseId, start__date__gte: start, end__date__lte: finish },
  });
  return response.data.results;
};

export const getIndividualVisitsApi = async () => {
  const response = await api.get(`${apiUrl}/individualVisits/`);
  return response.data.results;
};
