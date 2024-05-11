import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getAttendanceApi = async ({ date }) => {
  const response = await api.get(`${apiUrl}/attendance`, { params: { date: date } });
  return response.data;
};
