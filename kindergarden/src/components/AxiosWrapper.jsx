import { useContext, useEffect } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import api from "@/services/axios.config.js";

const AxiosWrapper = ({ children }) => {
  const { token, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
      config.headers.Authorization = `Token ${token}`;
      return config;
    });

    const responseInterceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
      invalidTokenHandler(error.response.status);
      return error;
    })

    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    }

  }, []);

  return children;
};

export default AxiosWrapper;