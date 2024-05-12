import { useContext, useEffect, useState } from "react";
import AuthContext from "@/contexts/AuthContext.jsx";
import api from "@/services/axios.config.js";
import Loader from "@/components/UI/loader/Loader.jsx";

const AxiosWrapper = ({ children }) => {
  const { token, invalidTokenHandler } = useContext(AuthContext);
  const [isAxiosReady, setIsAxiosReady] = useState(false);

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

    setIsAxiosReady(true);

    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    }

  }, [token]);

  return isAxiosReady ?
    children :
    <Loader />;
};

export default AxiosWrapper;