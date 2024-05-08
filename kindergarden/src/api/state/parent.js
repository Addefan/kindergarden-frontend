import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

export const getParentApi = async ({ id }) => {
  const [parent, child] = await Promise.all([
    api.get(`${apiUrl}/parents/`, { params: { user: id } }),
    api.get(`${apiUrl}/children/`, { params: { user: id } }),
  ]);
  return parent.data.results.map((item) => ({ ...item, child: child?.data.results }));
};
