import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { apiUrlTestingSystem } from "../utils";
import AuthContext from "../../contexts/auth-context";

export const useDiagnostics = () => {
  const url = `${apiUrlTestingSystem}/diagnostics/`;
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const result = await axios({
          method: "get",
          url,
          headers: {
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
        });
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return { diagnostics: data, isLoading, isError };
};
