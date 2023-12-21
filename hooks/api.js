import { useContext, useState } from "react";
import AuthContext from "../contexts/auth-context";
import api from "../axios.config";

export const useApiRequest = ({ method, url = null, modifyData = (data) => data }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { invalidTokenHandler } = useContext(AuthContext);

  const fetchData = async (requestData, requestUrl = url) => {
    const requestConfig = { method, url: requestUrl };
    const dataParam = method === "get" ? "params" : "data";
    requestConfig[dataParam] = requestData;

    setError(null);
    setIsLoading(true);

    try {
      const response = await api.request(requestConfig);
      setData(modifyData(response?.data));
    } catch (e) {
      invalidTokenHandler(e.response.status);
      setError(e.response.data.detail);
    }
    setIsLoading(false);
  };

  return { fetchData, isLoading, data, error };
};
