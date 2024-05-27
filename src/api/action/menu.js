import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const deleteMenuApi = async ({ id }) => {
  const response = await api.delete(`${apiUrl}/menu/${id}/`);

  return response.data;
};

export const updateMenuApi = async ({ id, ...data }) => {
  const response = await api.put(`${apiUrl}/menu/${id}/`, data);

  return response.data;
};

/* eslint-disable-next-line */
export const createMenuApi = async ({ id, ...data }) => {
  const response = await api.post(`${apiUrl}/menu/`, data);

  return response.data;
};
