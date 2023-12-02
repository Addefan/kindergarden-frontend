import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

// TODO название хука должно начинаться с use...
export const lessonHistory = () => {
  const url = `${apiUrl}/profile/specialist/timetable/`;

  const [lesson, setData] = useState({});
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

        console.log(result.data)
        setData(result.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { lesson, isLoading, isError };
};
