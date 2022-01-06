import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import AuthContext from 'contexts/auth-context';
import months from '../../config/months';

export const useVisiting = () => {

  const urlVisiting = `http://api-ds.a.uenv.ru/api/v1/groupVisits/count/`;
  const url = 'http://api-ds.a.uenv.ru/api/v1/groups/';

  const [data, setData] = useState([]);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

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
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          }
        });

        setGroups(result?.data?.results);

        let res = [];

        const month3 = moment().subtract(3, 'months').month() + 1;

        await result?.data?.results?.map(async ({ id, name }) => {
          const visit = await axios({
            method: 'get',
            params: { child__group: id, date__month: month3 },
            url:  urlVisiting,
            headers,
          });

          res = [...res, {date: months[month3], value: visit?.data?.total, group: name } ];
        });

        const month2 = moment().subtract(2, 'months').month() + 1;

        await result?.data?.results?.map(async ({ id, name }) => {
          const visit = await axios({
            method: 'get',
            params: { child__group: id, date__month: month2 },
            url:  urlVisiting,
            headers,
          });

          res = [...res, {date: months[month2], value: visit?.data?.total, group: name } ];
        });

        const month1 = moment().subtract(1, 'months').month() + 1;

        await result?.data?.results?.map(async ({ id, name }) => {
          const visit = await axios({
            method: 'get',
            params: { child__group: id, date__month: month1 },
            url:  urlVisiting,
            headers,
          });

          res = [...res, {date: months[month1], value: visit?.data?.total, group: name } ];
          setData(res);
        });


      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, groups, isLoading, isError };
};

export const useAllVisiting = () => {

  const urlVisiting = `http://api-ds.a.uenv.ru/api/v1/groupVisits/count/`;

  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken } = useContext(AuthContext);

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
        let res = [];

        const month3 = moment().subtract(3, 'months').month() + 1;

        const visit = await axios({
          method: 'get',
          params: { date__month: month3 },
          url:  urlVisiting,
          headers,
        });

        res = [...res, {date: months[month3], value: visit?.data?.total, group: "Все группы" } ];

        const month2 = moment().subtract(2, 'months').month() + 1;


        const visit2 = await axios({
          method: 'get',
          params: {  date__month: month2 },
          url:  urlVisiting,
          headers,
        });

        res = [...res, {date: months[month2], value: visit2?.data?.total, group: "Все группы" } ];

        const month1 = moment().subtract(1, 'months').month() + 1;

        const visit1 = await axios({
          method: 'get',
          params: { date__month: month1 },
          url:  urlVisiting,
          headers,
        });

        res = [...res, {date: months[month1], value: visit1?.data?.total, group: "Все группы" } ];
        setData(res);

      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlVisiting]);

  return { data, isLoading, isError };
};

