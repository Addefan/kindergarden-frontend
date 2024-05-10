import api from "@/services/axios.config.js";
import { apiUrl } from "../../../../hooks/utils.js";

export const getAttendanceApi = async ({ date }) => {
  const response = await api.get(`${apiUrl}/attendance`, { params: { date: date } });
  return response.data;
};
