import { apiUrl } from "@/services/consts.js";
import { useApiRequest } from "@/hooks/api";

export const useProfile = () => {
  const {
    fetchData: fetchProfile,
    isLoading: isProfileLoading,
    error: profileError,
    data: profile,
  } = useApiRequest({
    method: "get",
    url: `${apiUrl}/profile/`,
  });

  return { fetchProfile, isProfileLoading, profileError, profile };
};
