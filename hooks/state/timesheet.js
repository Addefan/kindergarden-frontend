import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useGroupVisits = () => {
  const url = 'http://api-ds.a.uenv.ru/api/v1/groups/';
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/individualVisits/`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const resultGroups = await axios({
          method: 'get',
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        const resultIndividualVisits = await axios({
            method: 'get',
            url: urlVisits,
            headers: {
                'Content-Type': 'application/json',
                'accept': 'application/json',
                'Authorization': `Token ${getToken()}`,
            }
        });

        setData({ 
            groups: resultGroups?.data?.results, 
            individualVisits: resultIndividualVisits?.data?.results });
      } catch (error) {
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, isLoading, isError };
};

export const useGroupByNameAndDate = (groupId) => {
  const url = `http://api-ds.a.uenv.ru/api/v1/groups/?id=${groupId}`;
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/individualVisits/?course=${groupId}`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const resultChildren = await axios({
          method: 'get',
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        console.log(resultChildren);

        const resultIndividualVisits = await axios({
            method: 'get',
            url: urlVisits,
            headers: {
                'Content-Type': 'application/json',
                'accept': 'application/json',
                'Authorization': `Token ${getToken()}`,
            }
        });

        setData({ 
            children: resultChildren?.data?.results[0].child_set, 
            individualVisits: resultIndividualVisits?.data?.results });
      } catch (error) {
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, isLoading, isError };
};