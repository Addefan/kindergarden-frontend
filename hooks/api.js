import { useContext, useState } from "react";
import AuthContext from "../contexts/auth-context";
import api from "../axios.config";

export const useApiRequest = ({ method, url, requestData = null }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { invalidTokenHandler } = useContext(AuthContext);

  const requestConfig = { method, url };
  const dataParam = method === "get" ? "params" : "data";
  requestConfig[dataParam] = requestData;

  const fetchData = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const response = await api.request(requestConfig);
      setData(response?.data);
    } catch (e) {
      invalidTokenHandler(e.response.status);
      setError(e.response.data.detail);
    }
    setIsLoading(false);
  };

  return { fetchData, isLoading, data, error };
};
