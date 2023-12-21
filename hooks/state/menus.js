import moment from "moment";
import { apiUrl } from "../utils";
import { useApiRequest } from "../api";

export const useMenus = () => {
  const modifyMenus = (menus) =>
    menus.map((menu) => ({
      title: `Меню на ${moment(menu.date).format("DD.MM.YYYY")}`,
      start: new Date(`${menu.date} 09:00`),
      end: new Date(`${menu.date} 18:00`),
      ...menu,
    }));

  const {
    fetchData: fetchMenus,
    isLoading: isMenusLoading,
    data: menus,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/menu/`,
    modifyData: modifyMenus,
  });

  return { fetchMenus, isMenusLoading, menus };
};
