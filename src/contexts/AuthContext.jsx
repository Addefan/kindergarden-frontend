import { createContext, useContext, useEffect, useState } from "react";
import { clearToken, getToken, storeToken } from "@/services/localData.js";
import { loginApi, logoutApi } from "@/api/action/auth.js";
import { getProfileApi } from "@/api/state/profile.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { useNavigate, useSearchParams } from "react-router-dom";
import { HOME, LOGIN } from "@/router/index.jsx";
import { NotifierContext } from "@/contexts/NotifierContext.jsx";

const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { setError } = useContext(NotifierContext);
  const [token, setToken] = useState(getToken);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);

  const [loginOnBackend, isLoginLoading, loginErrors] = useLoaderAndErrors(loginApi);
  const [fetchProfile, isProfileLoading, profileErrors] = useLoaderAndErrors(getProfileApi);
  const [logoutOnBackend, isLogoutLoading, logoutErrors] = useLoaderAndErrors(logoutApi);

  const saveToken = (token) => {
    setToken(token);
    storeToken(token);
  };

  const redirectAfterLogin = () => {
    const redirectPage = searchParams.get("next");
    if (redirectPage) {
      navigate(redirectPage)
    }
    else {
      navigate(HOME.path)
    }
  }

  const login = async ({ email, password }) => {
    const userData = await loginOnBackend({ email, password });
    if (loginErrors) {
      setError(loginErrors.join("\n"));
      return;
    }

    saveToken(userData.token);
    setRole(userData.role);
    setProfile({
      id: userData.user_id,
      first_name: userData.first_name,
      last_name: userData.last_name,
      patronymic: "",
    });

    redirectAfterLogin();
  };

  const invalidTokenHandler = (status) => {
    if (status === 401) {
      clearAuthData();
      navigate(LOGIN.path);
    }
  };

  const getProfile = async () => {
    const profileData = await fetchProfile(token);
    if (profileErrors) {
      return;
    }

    setRole(profileData.role);
    setProfile(profileData);
  };

  const clearAuthData = () => {
    setToken(null);
    setRole(null);
    setProfile(null);
    clearToken();
  };

  const logout = async () => {
    await logoutOnBackend();
    clearAuthData();
    navigate(LOGIN.path);
  };

  useEffect(() => {
    if (token) {
      getProfile();
    } else {
      clearAuthData();
    }
  }, [token]);

  const contextValue = {
    token,
    saveToken,
    invalidTokenHandler,

    role,
    profile,

    login,
    isLoginLoading,
    loginErrors,
    redirectAfterLogin,

    logout,
    isLogoutLoading,
    logoutErrors,

    getProfile,
    isProfileLoading,
    profileErrors,
  };

  return isProfileLoading ?
    <Loader /> :
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export default AuthContext;
