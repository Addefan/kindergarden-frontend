import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import isEmpty from 'lodash/isEmpty';
import axios from 'axios';

export const useSpecialist = () => {

  const urlSpecialist = `http://api-ds.a.uenv.ru/api/v1/profile/specialist/`;

  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [hasData, setHasData] = useState(true);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      const headers = {
        'Content-Type': 'application/json',
        'accept': 'application/json',
        'Authorization': `Token ${getToken()}`,
      }

      try {
        const result = await axios({
          method: 'get',
          url: urlSpecialist,
          headers,
        });

        setData({
          ...result?.data,
          parent: result?.data,
        });


      } catch (error) {
        invalidTokenHandler(error.response.status)
        setHasData(false)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlSpecialist]);

  return { specialist: data, isLoading, isError, hasData };
};
