import { useContext, useEffect, useState } from 'react';
import axios from 'axios';

import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const useProfile = () => {
  const urlProfile = `${apiUrl}/profile/`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);
  const { token, getToken } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      const headers = {
        'Content-Type': 'application/json',
        'accept': 'application/json',
        'Authorization': `Token ${token || getToken()}`,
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
