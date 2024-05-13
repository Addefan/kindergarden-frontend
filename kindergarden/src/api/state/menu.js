import api from "@/services/axios.config.js";
import { apiUrl } from "@/services/consts.js";

import { menuToCalendarEvent } from "@/services/date.js";

export const getMenuApi = async () => {
  const modifyMenus = (menus) => menus.map((menu) => menuToCalendarEvent(menu));

  const response = await api.get(`${apiUrl}/menu/`);

  return modifyMenus(response.data);
};
