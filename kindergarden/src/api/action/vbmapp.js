import moment from "moment";
import { apiUrl } from "@/services/consts.js";
import api from "@/services/axios.config.js";

export const createVbmappInfoApi = async ({ age, color, child_id }) => {
  const response = await api.post(`${apiUrl}/vbmapps/`, {
    child_age: age,
    test_date: moment().format("YYYY-MM-DD"),
    color,
    child: +child_id,
  });
  return response.data;
};

export const saveVbmappDataApi = async ({ data, vbmapp }) => {
  let sendingData = [];

  data.forEach(({ columns }) => {
    let send = {};
    Object.keys(columns).forEach((item) => {
      send = { ...send, [item]: parseInt(columns[item].value, 2) };
    });
    sendingData = [...sendingData, send];
  });

  const [level1, level2, level3] = await Promise.all([
    api.post(`${apiUrl}/vbmapps/levels/1/`, {
      ...sendingData[0],
      vbmapp,
    }),
    api.post(`${apiUrl}/vbmapps/levels/2/`, {
      ...sendingData[1],
      vbmapp,
    }),
    api.post(`${apiUrl}/vbmapps/levels/3/`, {
      ...sendingData[2],
      vbmapp,
    }),
  ]);

  return [level1?.data, level2?.data, level3?.data];
};

export const saveColorApi = async ({ color, vbmapp }) => {
  const response = await api.put(`${apiUrl}/vbmapps/${vbmapp?.id}/`, { ...vbmapp, color });
  return response.data;
};
