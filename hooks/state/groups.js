import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';
import useNotifier from '../notifier';


export const useGroups = () => {
  const url = 'http://api-ds.a.uenv.ru/api/v1/groups/';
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

  return { data, isLoading, isError };
};

export const useGroupVisits = (groupId, year, month) => {
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/groupVisits/?child__group=${groupId}&date__year=${year}&date__month=${month}`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const resultVisits = await axios({
            method: 'get',
            url: urlVisits,
            headers: {
                'Content-Type': 'application/json',
                'accept': 'application/json',
                'Authorization': `Token ${getToken()}`,
            }
        });

        setData({ 
            groupVisits: resultVisits?.data?.results,
            holidays: resultVisits?.data?.holidays,
        });
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [urlVisits]);

  return { data, isLoading, isError };
};

export const useChildGroupVisits = (childId, year, month) => {
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/groupVisits/?child=${childId}&date__year=${year}&date__month=${month}`;
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const resultVisits = await axios({
            method: 'get',
            url: urlVisits,
            headers: {
                'Content-Type': 'application/json',
                'accept': 'application/json',
                'Authorization': `Token ${getToken()}`,
            }
        });

        setData({ 
            groupVisits: resultVisits?.data?.results,
            holidays: resultVisits?.data?.holidays,
        });
      } catch (error) {
        invalidTokenHandler(error.response.status)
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
  const { setError } = useNotifier();
  const { getToken } = useContext(AuthContext);

  const createVisit = async (date, status, child, course) => {
    setLoading(true);
    fetch(
      `http://api-ds.a.uenv.ru/api/v1/groupVisits/`,
      {
        method: 'post',
        body: JSON.stringify({ date, status, child, group: parseInt(course, 10)}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        onSubmit();
      } else {
        const data = await response.json();
        setError(data[Object.keys(data)[0]][0]);
      }
      setLoading(false);
    })
  };

  return { loading, createVisit };
}