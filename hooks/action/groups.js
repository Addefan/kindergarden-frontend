import { apiUrl } from "../utils";
import { useApiRequest } from "../api";

export const useCreateVisit = () => {
  const {
    fetchData: createVisit,
    isLoading: isVisitCreating,
    data: newVisit,
  } = useApiRequest({
    method: "post",
    url: `${apiUrl}/groupVisits/`,
  });

  return { createVisit, isVisitCreating, newVisit };
};

export const useUpdateVisit = () => {
  const {
    fetchData: updateVisit,
    isLoading: isVisitUpdating,
    data: updatedVisit,
  } = useApiRequest({
    method: "patch",
  });

  return { updateVisit, isVisitUpdating, updatedVisit };
};

export const useDeleteVisit = () => {
  const { fetchData: deleteVisit, isLoading: isVisitDeleting } = useApiRequest({
    method: "delete",
  });

  return { deleteVisit, isVisitDeleting };
};
