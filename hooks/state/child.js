import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useChild = ({ id }) => {

  const urlChild = `http://api-ds.a.uenv.ru/api/v1/children/${  id  }/`;
  const urlApplication = `http://api-ds.a.uenv.ru/api/v1/children/application/`;
  const urlVisiting = `http://api-ds.a.uenv.ru/api/v1/groupVisits/count/`;
  const urlIndividualVisiting = `http://api-ds.a.uenv.ru/api/v1/individualVisits/count/`;
  const urlParent = 'http://api-ds.a.uenv.ru/api/v1/parents/';

  const [data, setData] = useState({});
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
          url: urlChild,
          headers,
        });

        const application = await axios({
          method: 'get',
          url: urlApplication,
          params: { child: id },
          headers,
        });

        const attended = await axios({
          method: 'get',
          url: urlVisiting,
          params: { child: id, status: '+' },
          headers,
        });

        const notAttended = await axios({
          method: 'get',
          url: urlVisiting,
          params: { child: id, status: 'УП' },
          headers,
        });

        const individualAttended = await axios({
          method: 'get',
          url: urlIndividualVisiting,
          params: { child: id, status: '+' },
          headers,
        });

        const individualNotAttended = await axios({
          method: 'get',
          url: urlIndividualVisiting,
          params: { child: id, status: 'УП' },
          headers,
        });

        const parent = await axios({
          method: 'get',
          url: urlParent,
          params: { user: result?.data?.user },
          headers,
        });

        setData({
          ...result?.data,
          parent: parent?.data?.results,
          application: application?.data?.results,
          attended: attended?.data?.total,
          notAttended: notAttended?.data?.total,
          individualAttended: individualAttended?.data?.total,
          individualNotAttended: individualNotAttended?.data?.total,
        });

      } catch (error) {
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlChild]);

  return { child: data, isLoading, isError };
};
