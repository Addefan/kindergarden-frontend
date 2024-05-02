import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";
import { milestoneTranslatedMap } from "../../../../components/pages/diagnostics/utils.js";

export const getVbmappSessionsApi = async ({ groupId = "", childId = "" }) => {
  const response = await api.get(`${apiUrl}/vbmapps/sessions`, {
    params: {
      group: groupId,
      child: childId,
    },
  });
  return response.data;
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
