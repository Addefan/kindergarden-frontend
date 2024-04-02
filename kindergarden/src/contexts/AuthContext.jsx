import { createContext, useEffect, useState } from "react";
import { clearToken, getToken } from "@/services/localData.js";
import { useLogin } from "@/hooks/action/auth.js";
import { useProfile } from "@/hooks/state/profile.js";
import Loader from "@/components/UI/loader/Loader.jsx";

const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(getToken);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);

  const { loginOnBackend, isLoginLoading, loginError } = useLogin();
  const { fetchProfile, isProfileLoading, profileError } = useProfile();

  const login = async ({ email, password }) => {
    const userData = await loginOnBackend({ email, password });
    setToken(userData.token);
    setRole(userData.role);
    setProfile({
      id: userData.user_id,
      firstName: userData.first_name,
      lastName: userData.last_name,
    });
    await getProfile();
    // TODO: redirect logic
  };

  const invalidTokenHandler = (status) => {
    if (status === 401) {
      logout();
      // TODO: Router.push(LOGIN.pattern);
    }
  };

  const getProfile = async () => {
    const profileData = await fetchProfile({});
    setRole(profileData.role);
    setProfile(profileData);
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setProfile(null);
    clearToken();
  };

  useEffect(() => {
    getProfile();
  }, []);

  const contextValue = {
    token,
    role,
    profile,
    logout,
    invalidTokenHandler,

    login,
    isLoginLoading,
    loginError,

    getProfile,
    isProfileLoading,
    profileError,
  };

  return isProfileLoading ?
    <Loader /> :
    <AuthContext.Provider value={contextValue}>{ children }</AuthContext.Provider>
}

export default AuthContext
