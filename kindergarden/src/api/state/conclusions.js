import api from "@/services/axios.config.js";
import { apiUrlTestingSystem } from "../../../../hooks/utils.js";

export const getConclusionsApi = async ({ diagnosticId, groupId = "", childId = "" }) => {
  const response = await api.get(`${apiUrlTestingSystem}/conclusions/${diagnosticId}`, {
    params: {
      group: groupId,
      child: childId,
    },
  });
  return response.data;
};
