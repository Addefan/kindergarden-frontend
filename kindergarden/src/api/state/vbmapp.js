import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";
import { milestoneTranslatedMap } from "@/components/diagnostics/utils.js";

export const getVbmappChildApi = async ({ id }) => {
  const response = await api.get(`${apiUrl}/children/${id}/`);
  return response.data;
};

export const getVbmappSessionsApi = async ({ groupId = "", childId = "" }) => {
  const response = await api.get(`${apiUrl}/vbmapps/sessions`, {
    params: {
      group: groupId,
      child: childId,
    },
  });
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

export const getVbmappDetailsApi = async ({ childId = "", groupId = "" }) => {
  const response = await api.get(`${apiUrl}/vbmapps/details`, {
    params: {
      group: groupId,
      child: childId,
    },
  });
  const result = response.data;
  const modifiedSessions = Object.keys(milestoneTranslatedMap).map((milestone) => ({
    question: milestoneTranslatedMap[milestone],
    results: result?.data?.map((detail) => ({ child: detail.full_name, score: detail.results[milestone] })),
  }));
  const modifiedConclusions = result?.data?.map((detail) => ({
    child: detail.full_name,
    level: detail.results.summary.level,
    first_level_points: detail.results.summary.first_level_points,
    second_level_points: detail.results.summary.second_level_points,
    third_level_points: detail.results.summary.third_level_points,
  }));
  return { sessions: modifiedSessions, conclusions: modifiedConclusions };
};
