import { useApiRequest } from "@/hooks/api.js";
import { apiUrl } from "@/services/consts.js";

export const useLogin = () => {
  const {
    fetchData: loginOnBackend,
    isLoading: isLoginLoading,
    data: userData,
    error: loginError,
  } = useApiRequest({
    method: "post",
    url: `${apiUrl}/auth/login/`,
  });

  return { loginOnBackend, isLoginLoading, loginError, userData };
};
