import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const createEventApi = async ({ title, description, started_at, ended_at }) => {
  const response = await api.post(`${apiUrl}/event/`, { title, description, started_at, ended_at });

  return {
    ...response?.data,
    started_at: new Date(response?.data?.started_at),
    ended_at: new Date(response?.data?.ended_at),
  };
};

export const deleteEventApi = async ({ id }) => {
  const response = await api.delete(`${apiUrl}/event/${id}/`);

  return response.data;
};

export const updateEventApi = async ({ id, title, description, started_at, ended_at }) => {
  const response = await api.put(`${apiUrl}/event/${id}/`, { title, description, started_at, ended_at });

  return {
    ...response?.data,
    started_at: new Date(response?.data?.started_at),
    ended_at: new Date(response?.data?.ended_at),
  };
};
