import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';
import AuthContext from 'contexts/auth-context';
import months from 'config/months';

export const useDashboardData = () => {

  const url = 'http://api-ds.a.uenv.ru/api/v1/groups/';
  const urlDashboard = 'http://api-ds.a.uenv.ru/api/v1/dashboard/'

  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]);
  const [groups, setGroups] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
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
          url,
          headers,
        });

        setGroups(result?.data?.results);

        const visiting = await axios({
          method: 'get',
          url: urlDashboard,
          headers,
        });

        let preparedData = [];

        const month3 = moment().subtract(3, 'months').month() + 1;

        await visiting?.data?.visits.forEach((item) => {
          preparedData = [...preparedData, {date: months[month3], value: item?.two_months_before, group: item?.group?.name } ];
        });

        const month2 = moment().subtract(2, 'months').month() + 1;

        await visiting?.data?.visits.forEach((item) => {
          preparedData = [...preparedData, {date: months[month2], value: item?.prev, group: item?.group?.name } ];
        });

        const month1 = moment().subtract(1, 'months').month() + 1;

        await visiting?.data?.visits.forEach((item) => {
          preparedData = [...preparedData, {date: months[month1], value: item?.current, group: item?.group?.name } ];
        });

        await setAllData([
          { date: months[month3], value: visiting?.data?.total?.visits?.two_months_before, group: 'Все группы' },
          { date: months[month2], value: visiting?.data?.total?.visits?.prev, group: 'Все группы' },
          { date: months[month1], value: visiting?.data?.total?.visits?.current, group: 'Все группы' },
          ]);

        setData(preparedData);

      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, groups, isLoading, isError, allData };
};
