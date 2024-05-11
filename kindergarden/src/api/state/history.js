import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const getLessonHistoryApi = async () => {
  const result = await api.get(`${apiUrl}/profile/specialist/timetable/`);
  return result.data;
};
