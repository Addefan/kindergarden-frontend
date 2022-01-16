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

export const useGroupByNameAndDate = (groupId, year, month) => {
  const url = `http://api-ds.a.uenv.ru/api/v1/groups/?id=${groupId}`;
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/individualVisits/?course=${groupId}&date__year=${year}&date__month=${month}`;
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


export const useIndividualVisits = (groupId, childId, year, month) => {
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/individualVisits/?course=${groupId}&date__year=${year}&date__month=${month}&child=${childId}`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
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
            individualVisits: resultIndividualVisits?.data?.results });
      } catch (error) {
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [urlVisits]);

  return { data, isLoading, isError };
};

export const useCreateVisit = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const createVisit = async (date, status, child, course) => {
    setLoading(true);
    fetch(
      `http://api-ds.a.uenv.ru/api/v1/users/individualVisits/`,
      {
        method: 'post',
        body: JSON.stringify({ date, status, child, course: parseInt(course, 10)}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        onSubmit();
      }
      setLoading(false);
    })
  };

  return { loading, createVisit };
}

