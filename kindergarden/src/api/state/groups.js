import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getChildGroupVisits = async (childId, year, month) => {
  const response = await api.get(`${apiUrl}/groupVisits/`, {
    params: {
      child: childId,
      date__year: year,
      date__month: month,
    },
  });
  console.log(response);
  return {
    groupVisits: response.data.results,
    holidays: response.data.holidays,
  };
};
