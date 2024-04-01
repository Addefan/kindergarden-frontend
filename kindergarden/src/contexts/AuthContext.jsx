import { createContext, useState } from "react";
import { clearToken, getToken } from "@/services/localData.js";
import { useLogin } from "@/hooks/action/auth.js";

const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(getToken);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);

  const { loginOnBackend, isLoginLoading, loginError } = useLogin();

  const login = async ({ email, password }) => {
    const userData = await loginOnBackend({ email, password });
    setToken(userData.token);
    setRole(userData.role);
    setProfile({
      userId: userData.user_id,
      firstName: userData.first_name,
      lastName: userData.last_name,
    });
    // TODO: redirect logic
  };

  const fetchProfile = () => {
    // TODO: call useProfile on first app render
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    setProfile(null);
    clearToken();
  };

  const contextValue = {
    token,
    role,
    profile,
    logout,

    loginOnBackend,
    isLoginLoading,
    loginError,
  };

  return <AuthContext.Provider value={contextValue}>{ children }</AuthContext.Provider>
}

export default AuthContext
