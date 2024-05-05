import api from "@/services/axios.config.js";
import { apiUrl, apiUrlTestingSystem } from "@/services/consts.js";

export const getRadarChartDataApi = async (id) => {
  const response = await api.get(`${apiUrlTestingSystem}/radarChart/`, { params: { child_id: id } });
  return response.data;
};

export const getRadarChartVbmappDataApi = async (id) => {
  const response = await api.get(`${apiUrl}/vbmapps/radar_chart`, { params: { child_id: id } });
  return response.data;
};

export const getChildrenApi = async () => {
  const response = await api.get(`${apiUrl}/children/`);
  return response.data;
};
