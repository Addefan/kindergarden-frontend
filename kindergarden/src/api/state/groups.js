import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getChildGroupVisits = (childId, year, month) => {
  const response = api.get(`${apiUrl}/groupVisits/`, {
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
