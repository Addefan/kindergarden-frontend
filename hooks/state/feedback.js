import { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from 'contexts/auth-context';
import { apiUrl } from "../utils";

export const useFeedbacks = ({ page, child }) => {
  const url = `${apiUrl}/feedback/`;
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const result = await axios({
          method: 'get',
          url,
          params: { page_size: 2, page, child },
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        setData(result?.data?.results);
        setCount(result?.data?.count);

      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [page, child]);

  return { feedbacks: data, isLoading, isError, count };
};