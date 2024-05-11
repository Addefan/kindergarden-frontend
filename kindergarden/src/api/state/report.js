import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";
import { createSearchParams } from "react-router-dom";

export const getReportApi = async ({ start_date, end_date }) => {
  const response = await api.get(`${apiUrl}/report?${createSearchParams({ start_date, end_date })}`);

  return response.data;
};
