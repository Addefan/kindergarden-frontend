import { apiUrl } from "../utils";
import { useApiRequest } from "../api";

export const useMenus = () => {
  const {
    fetchData: fetchMenus,
    isLoading: isMenusLoading,
    data: menus,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/menu/`,
  });
  return { fetchMenus, isMenusLoading, menus };
};
