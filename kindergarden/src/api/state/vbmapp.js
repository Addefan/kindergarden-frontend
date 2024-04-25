import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getVbmappChildApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/children/${id}/`);
  return response.data;
};

export const getVbmappDataApi = async ({ child_id, id }) => {
  const [result, level1, level2, level3] = await Promise.all([
    api.get(`${apiUrl}/vbmapps/`, { params: { child: child_id, id } }),
    api.get(`${apiUrl}/vbmapps/levels/1/`, { params: { vbmapp__child: child_id } }),
    api.get(`${apiUrl}/vbmapps/levels/2/`, { params: { vbmapp__child: child_id } }),
    api.get(`${apiUrl}/vbmapps/levels/3/`, { params: { vbmapp__child: child_id } }),
  ]);
  const data = result.data.results;
  const infoData = {
    level1: level1?.data?.results,
    level2: level2?.data?.results,
    level3: level3?.data?.results,
  };
  return [data, infoData];
};
