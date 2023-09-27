import {apiUrl} from "../utils";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";

export const useMenus = () => {
  const url = `${apiUrl}/menu/`;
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
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
        })
        console.log(result)
        setData(
          result?.data
        );
      } catch (error) {
        console.log(error)
        invalidTokenHandler(error?.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return {data, isLoading, isError};
}