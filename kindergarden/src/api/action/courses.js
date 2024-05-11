import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const createCourseVisit = async (date, status, child, event) => {
  const response = await api.post(`${apiUrl}/individualVisits/`, {
    date,
    status,
    child,
    course_event: parseInt(event, 10),
  });
  return response.data;
};
