import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';
import useNotifier from '../notifier';

export const useCourses = () => {
  const url = 'http://api-ds.a.uenv.ru/api/v1/courses/';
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

export const useCourseEvents = (courseId, start, finish) => {
  const url = `http://api-ds.a.uenv.ru/api/v1/courseEvents/?course=${courseId}&start__date__gte=${start}&end__date__lte=${finish}`;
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

export const useCourseEventsByCourseId = (courseId) => {
  const url = `http://api-ds.a.uenv.ru/api/v1/courseEvents/`;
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
          params: { course: courseId },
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


export const useEvents = (childId, start, finish) => {
  const url = `http://api-ds.a.uenv.ru/api/v1/courseEvents/?course__attenders=${childId}&start__date__gte=${start}&end__date__lte=${finish}`;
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


export const useIndividualVisits = () => {
  const urlVisits = `http://api-ds.a.uenv.ru/api/v1/individualVisits/`;
  const [data, setData] = useState([]);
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

        console.log('useIndVisits', resultVisits);

        setData(resultVisits?.data?.results);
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

export const useCourseCreateVisit = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const { setError } = useNotifier();
  const { getToken } = useContext(AuthContext);

  const createVisit = async (date, status, child, event) => {
    setLoading(true);
    fetch(
      `http://api-ds.a.uenv.ru/api/v1/individualVisits/`,
      {
        method: 'post',
        body: JSON.stringify({ date, status, child, course_event: parseInt(event, 10)}),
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

