import { useContext, useState } from "react";
import AuthContext from "../contexts/auth-context";
import api from "../axios.config";

export const useApiRequest = ({ method, url = null, modifyData = (data) => data, requestOptions = {} }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { invalidTokenHandler } = useContext(AuthContext);

  const fetchData = async (requestData, requestUrl = url, options = requestOptions) => {
    const requestConfig = { method, url: requestUrl, ...options };
    const dataParam = method === "get" ? "params" : "data";
    requestConfig[dataParam] = requestData;

    let result = null;
    setError(null);
    setIsLoading(true);

    try {
      const response = await api.request(requestConfig);
      result = modifyData(response?.data);
      setData(result);
    } catch (e) {
      invalidTokenHandler(e.response.status);
      setError(e.response.data.detail || e.message);
    }
    setIsLoading(false);
    return result;
  };

  return { fetchData, isLoading, data, error };
};
