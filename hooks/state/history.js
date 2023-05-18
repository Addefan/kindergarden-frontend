import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const lessonHistory = () => {
  const url = `${apiUrl}/profile/specialist/timetable/?fields=date&fields=time&fields=title&fields=educational_area&fields=group_or_child`;

  const [lesson, setData] = useState({});
  const [isLoadings, setIsLoading] = useState(false);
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

  return { lesson, isLoadings, isError };
};
