import { apiUrl } from "../utils";
import { useApiRequest } from "../api";
import { menuToCalendarEvent } from "../../components/pages/menus/utils";

export const useMenus = () => {
  const modifyMenus = (menus) => menus.map((menu) => menuToCalendarEvent(menu));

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
