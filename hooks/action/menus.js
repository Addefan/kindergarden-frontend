import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useCreateMenu = () => {
  const {
    fetchData: createMenu,
    isLoading: isMenusCreating,
    data: menu,
  } = useApiRequest({
    method: "post",
    url: `${apiUrl}/menu/`,
  });
  return { createMenu, isMenusCreating, menu };
};

export const useUpdateMenu = ({ id }) => {
  const {
    fetchData: updateMenu,
    isLoading: isMenuUpdating,
    data: menu,
  } = useApiRequest({
    method: "put",
    url: `${apiUrl}/menu/${id}`,
  });
  return { updateMenu, isMenuUpdating, menu };
};

export const useDeleteMenu = ({ id }) => {
  const {
    fetchData: deleteMenu,
    isLoading: isMenuDeleting,
    error: deletingError,
  } = useApiRequest({
    method: "delete",
    url: `${apiUrl}/menu/${id}`,
  });
  return { deleteMenu, isMenuDeleting, deletingError };
};
