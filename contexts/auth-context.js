import React, { createContext, useMemo, useState } from "react";
import { Router } from "routes";
import { LOGIN } from "../config/routes";

const AuthContext = createContext({
  token: "",
  isLoggedIn: false,
  login: () => {},
  logout: () => {},
});

export const AuthContextProvider = ({ children }) => {
  const getToken = () => (typeof window !== "undefined" ? window.localStorage.getItem("accessToken") : "");

  const [token, setToken] = useState(getToken);

  const userIsLogIn = !!token;

  const loginHandler = (newToken) => {
    setToken(newToken);
  };

  const logoutHandler = () => {
    setToken(null);
  };

  const invalidTokenHandler = (status) => {
    if (status === 401) {
      window.localStorage.removeItem("accessToken");
      Router.push(LOGIN.pattern);
      logoutHandler();
    }
  };

  const contextValue = useMemo(
    () => ({
      token,
      isLoggedIn: userIsLogIn,
      login: loginHandler,
      logout: logoutHandler,
      invalidTokenHandler,
      getToken,
      setToken,
    }),
    [userIsLogIn, loginHandler, logoutHandler]
  );

  return <AuthContext.Provider value={contextValue}> {children} </AuthContext.Provider>;
};

export default AuthContext;
