import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getEventsApi = async () => {
  const response = await api.get(`${apiUrl}/event/`);

  return response?.data?.results.map((event) => ({
    ...event,
    started_at: new Date(event.started_at),
    ended_at: new Date(event.ended_at),
  }));
};
