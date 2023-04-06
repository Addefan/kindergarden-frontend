import {useContext, useEffect, useState} from "react";
import axios from "axios";
import {apiUrl} from "../utils";
import AuthContext from "../../contexts/auth-context";

export const useLessons = () => {
  const url = `${apiUrl}/lesson/`;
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
          method: 'get',
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        setData(result?.data?.results);
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  return { lessons: data, isLoading, isError };
  
};

export const useLesson = ({ id }) => {
  const url = `${apiUrl}/lesson/${id}/`;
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
          method: 'get',
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        setData(result?.data?.results);
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, );

  return { lessons: data, isLoading, isError };

};