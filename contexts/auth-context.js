import React, { createContext, useMemo, useState } from 'react';

const AuthContext = createContext({
  token: '',
  isLoggedIn:  false,
  login: () => {},
  logout: () => {},
});

export const AuthContextProvider = (props) => {
  const [token, setToken] = useState(null);

  const userIsLogIn = !!token;

  const loginHandler = (newToken) => {
    setToken(newToken)
  };

  const logoutHandler = () => {
    setToken(null);
  };

  const contextValue =useMemo(() => ({
    token,
    isLoggedIn: userIsLogIn,
    login: loginHandler,
    logout: logoutHandler,
  }), [userIsLogIn, loginHandler, logoutHandler]);

  return <AuthContext.Provider value={contextValue}> {props.children} </AuthContext.Provider>
};

export default AuthContext;