import { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from 'contexts/auth-context';
import { apiUrl } from "../utils";

export const usePortrait = () => {
  const url = `${apiUrl}/tests/portrait/`;
  const [portrait, setPortrait] = useState([]);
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
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        setPortrait(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }

      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return {portrait, isLoading, isError};
};
