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

export const getTaskByIdApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/groupTasks/${id}`);
  return response.data;
};

export const getCourseTaskApi = async ({ event }) => {
  const response = await api.get(`${apiUrl}/courseTasks/`, { params: { course_event: event } });
  return response.data.results;
};

export const getCourseEventsByCourseIdApi = async (courseId) => {
  const response = await api.get(`${apiUrl}/courseEvents/`, { params: { course: courseId } });
  return response.data.results;
};

export const getCoursesApi = async () => {
  const response = await api.get(`${apiUrl}/courses/`);
  return response.data.results;
};
