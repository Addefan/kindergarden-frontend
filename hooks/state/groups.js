import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';
import useNotifier from '../notifier';
import { apiUrl } from '../utils';


export const useGroups = () => {
  const url = `${apiUrl}/groups/`;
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

// TODO внутри речь про поиск детей, а хук почему-то group visits называется
export const useGroupVisits = (child, groupId, year, month) => {
  let urlVisits
  // TODO собирать параметры на уровне axios, а не вручную
  if (!child) {
      urlVisits = `${apiUrl}/children_search/?group=${groupId}&date__year=${year}&date__month=${month}`
  }
  else {
    // const urlVisits = `${apiUrl}/groupVisits/?child__group=${groupId}&date__year=${year}&date__month=${month}`;
    // http://api-ds.a.uenv.ru/api/v1/children_search/?search=тестовый&date__year=2022&date__month=12&page=1
    urlVisits = `${apiUrl}/children_search/?search=${child}&group=${groupId}&date__year=${year}&date__month=${month}`
    // const urlVisits = `${apiUrl}/children_search/?search=тестовый&date__year=${year}&date__month=${month}`
  }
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
            groupVisits: resultVisits?.data?.results.children,
            holidays: resultVisits?.data?.results?.holidays,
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
  const urlVisits = `${apiUrl}/groupVisits/?child=${childId}&date__year=${year}&date__month=${month}`;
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
      `${apiUrl}/groupVisits/`,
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

export const useGroupAbsence = () => {
  const url = `${apiUrl}/groupAbsence/`;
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
        console.log(result)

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