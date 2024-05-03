import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getGroupsApi = async () => {
  const response = await api.get(`${apiUrl}/groups/`);
  return response.data.results;
};

export const getChildGroupVisitsApi = async (childId, year, month) => {
  const response = await api.get(`${apiUrl}/groupVisits/`, {
    params: {
      child: childId,
      date__year: year,
      date__month: month,
    },
  });
  return {
    groupVisits: response.data.results,
    holidays: response.data.holidays,
  };
};

export const getGroupVisitsApi = async (child, groupId, year, month) => {
  const response = await api.get(`${apiUrl}/children_search/`, {
    params: {
      search: child,
      group: groupId,
      date__year: year,
      date__month: month,
    },
  });
  return {
    groupVisits: response.data.results.children,
    holidays: response.data.results?.holidays,
  };
};
