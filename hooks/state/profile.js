import { useContext, useEffect, useState } from 'react';
import axios from 'axios';

import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const useProfile = () => {
  const urlProfile = `${apiUrl}/profile/`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { token, getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      const headers = {
        'Content-Type': 'application/json',
        'accept': 'application/json',
        'Authorization': `Token ${token || getToken()}`, // TODO убрать вызов функции, токен должен приходить из контекста
      }

      try {
        const result = await axios({
          method: 'get',
          url: urlProfile,
          headers,
        });

        setData({
          ...result?.data,
        });
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };

    if (token || getToken()) {
      fetchData();
    }
  }, [urlProfile, token]);

  return { profile: data, isLoading, isError };
};
