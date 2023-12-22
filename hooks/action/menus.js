import { useApiRequest } from "../api";
import { apiUrl } from "../utils";

export const useCreateMenu = () => {
  const {
    fetchData: createMenu,
    isLoading: isMenuCreating,
    error: createError,
  } = useApiRequest({
    method: "post",
    url: `${apiUrl}/menu/`,
  });
  return { createMenu, isMenuCreating, createError };
};

export const useUpdateMenu = ({ id }) => {
  const {
    fetchData: updateMenu,
    isLoading: isMenuUpdating,
    error: updateError,
  } = useApiRequest({
    method: "put",
    url: `${apiUrl}/menu/${id}/`,
  });
  return { updateMenu, isMenuUpdating, updateError };
};

export const useDeleteMenu = ({ id }) => {
  const {
    fetchData: deleteMenu,
    isLoading: isMenuDeleting,
    error: deleteError,
  } = useApiRequest({
    method: "delete",
    url: `${apiUrl}/menu/${id}/`,
  });
  return { deleteMenu, isMenuDeleting, deleteError };
};
