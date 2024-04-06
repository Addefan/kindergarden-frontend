import { apiUrl } from "@/services/consts.js";
import { useApiRequest } from "@/hooks/api";

export const useSpecialist = () => {
  const {
    fetchData: fetchSpecialist,
    isLoading: isSpecialistLoading,
    error: specialistError,
    data: specialist,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/profile/specialist/`,
  });

  return { fetchSpecialist, isSpecialistLoading, specialistError, specialist };
};
