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

export const getChildApi = async ({ id }) => {
  const [result, application] = await Promise.all([
    api.get(`${apiUrl}/children/${id}/`),
    api.get(`${apiUrl}/children/application/`, { params: { child: id } }),
  ]);
  return {
    ...result?.data,
    parent: result?.data?.user?.parent_set,
    application: application?.data?.results,
    attended: result?.data?.group_visits,
    notAttended: result?.data?.group_truancies,
    individualAttended: result?.data?.individual_visits,
    individualNotAttended: result?.data?.individual_truancies,
  };
};

export const getTestingsApi = async ({ id }) => {
  const response = await api.get(`${apiUrlTestingSystem}/tests/?child_id=${id}`);
  return response.data;
};

export const getChildByIdApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/children/${id}/`);
  return response.data;
};

export const getAnamnesisApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/children/${id}/anamnesis/`);
  return response.data;
};

export const getCertificateApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/children/${id}/birthCertificate/`);
  return response.data;
};
