import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";
import { createSearchParams } from "react-router-dom";

export const exportBlobApi = async ({ start_date, end_date }) => {
  const response = await api.get(`${apiUrl}/report/download?${createSearchParams({ start_date, end_date })}`, {
    responseType: "blob",
  });

  return response.data;
};
