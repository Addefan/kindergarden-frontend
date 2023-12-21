import moment from "moment";
import { apiUrl } from "../utils";
import { useApiRequest } from "../api";

export const useMenus = () => {
  const {
    fetchData: fetchMenus,
    isLoading: isMenusLoading,
    data: apiMenus,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/menu/`,
  });

  const menus = apiMenus.map((menu) => ({
    title: `Меню на ${  moment(menu.date).format("DD.MM.YYYY")}`,
    start: new Date(`${menu.date  } 09:00`),
    end: new Date(`${menu.date  } 18:00`),
    ...menu,
  }));

  return { fetchMenus, isMenusLoading, menus };
};
