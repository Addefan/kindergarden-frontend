import React, { createContext, useState } from "react";

export const NotifierContext = createContext({});

const NotifierProvider = ({ children }) => {
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  const setSuccess = (successMessage) => {
    setMessage(successMessage);
    setType("success");
  };

  const setSuccessUpdated = (successMessage) => {
    setMessage(successMessage);
    setType("update");
  };

  const setError = (errorMessage) => {
    setMessage(errorMessage);
    setType("error");
  };

  const clearMessage = () => {
    setMessage("");
    setType("");
  };

  const context = {
    message,
    type,
    setError,
    setSuccess,
    clearMessage,
    setSuccessUpdated,
  };

  return <NotifierContext.Provider value={context}>{children}</NotifierContext.Provider>;
};

export default NotifierProvider;
