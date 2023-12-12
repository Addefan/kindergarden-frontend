import { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from "contexts/auth-context";
import { apiUrlTestingSystem } from "../utils";

export const useTestings = (id = null) => {
  const url = `${apiUrlTestingSystem}/tests/?child_id=${id}`;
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
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }

      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return { data, isLoading, isError };
};
