import { apiUrl } from "@/services/consts.js";
import { useApiRequest } from "@/hooks/api";

export const useProfile = () => {
  const {
    fetchData: fetchProfile,
    isLoading: isProfileLoading,
    data: profile,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/profile/`,
  });

  return { fetchProfile, isProfileLoading, profile };
};
