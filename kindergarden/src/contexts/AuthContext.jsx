import { createContext, useState } from "react";
import { clearToken, getToken } from "@/services/localData.js";

const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(getToken);
  const [role, setRole] = useState(null);
  const [profile, setProfile] = useState(null);

  const login = () => {

  };

  const fetchProfile = () => {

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
  };

  return <AuthContext.Provider value={contextValue}>{ children }</AuthContext.Provider>
}

export default AuthContext
