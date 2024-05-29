import { apiUrlTestingSystem } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const getSessionsApi = async ({ groupId = "", childId = "", diagnosticId = "" }) => {
  const response = await api.get(`${apiUrlTestingSystem}/sessions/`, {
    params: {
      group: groupId,
      child: childId,
      diagnostics: diagnosticId,
    },
  });
  return response.data;
};

export const getSessionsWithQuestionsApi = async ({ diagnosticId, groupId = "", childId = "" }) => {
  const response = await api.get(`${apiUrlTestingSystem}/sessions/${diagnosticId}`, {
    params: {
      group: groupId,
      child: childId,
    },
  });
  return response.data;
};
