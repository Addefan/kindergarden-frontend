import { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from "contexts/auth-context";
import { apiUrl } from "../utils";

export const useDashboardData = () => {
  const url = `${apiUrl}/dashboard/`;

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      const headers = {
        "Content-Type": "application/json",
        accept: "application/json",
        Authorization: `Token ${getToken()}`,
      };

      try {
        const response = await axios({
          method: "get",
          url,
          headers,
        });

        setData(response.data);
      } catch (error) {
        invalidTokenHandler(error.response.status);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, isLoading, isError };
};
