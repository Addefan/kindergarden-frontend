import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';
import { apiUrl } from '../utils';

export const useChild = ({ id }) => {

  const urlChild = `${apiUrl}/children/${  id  }/`;
  const urlApplication = `${apiUrl}/children/application/`;
  const urlVisiting = `${apiUrl}/groupVisits/count/`;
  const urlIndividualVisiting = `${apiUrl}/individualVisits/count/`;
  const urlChildTestings = `${apiUrl}/children/${  id  }/tests/`;

  const [data, setData] = useState({});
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
          params: { child: id, status: '' },
          headers,
        });

        const notAttended = await axios({
          method: 'get',
          url: urlVisiting,
          params: { child: id, status: 'НУ' },
          headers,
        });

        const individualAttended = await axios({
          method: 'get',
          url: urlIndividualVisiting,
          params: { child: id, status: '' },
          headers,
        });

        const individualNotAttended = await axios({
          method: 'get',
          url: urlIndividualVisiting,
          params: { child: id, status: 'НУ' },
          headers,
        });

        const testings = await axios({
          method: 'get',
          url: urlChildTestings,
          headers,
        });

        setData({
          ...result?.data,
          parent: result?.data?.user?.parent_set,
          application: application?.data?.results,
          attended: attended?.data?.total,
          notAttended: notAttended?.data?.total,
          individualAttended: individualAttended?.data?.total,
          individualNotAttended: individualNotAttended?.data?.total,
          testings: testings?.data,
        });


      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlChild]);

  return { child: data, isLoading, isError };
};

export const useChildById = ({ id }) => {

  const urlChild = `${apiUrl}/children/${  id  }/`;

  const [data, setData] = useState({});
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
          url: urlChild,
          headers,
        });

        setData({ ...result?.data });
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlChild]);

  return { child: data, isLoading, isError };
};

export const useAnamnesis = ({ id }) => {
  const urlAnamnesis = `${apiUrl}/children/${id}/anamnesis/`;

  const [data, setData] = useState({});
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
          url: urlAnamnesis,
          headers,
        });

        setData({ ...result?.data });
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlAnamnesis]);

  return { anamnesis: data, isLoading, isError };
}

export const useCertificate = ({ id }) => {
  const urlCertificate = `${apiUrl}/children/${id}/birthCertificate/`;

  const [data, setData] = useState({});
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
          url: urlCertificate,
          headers,
        });

        setData({ ...result?.data });
      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlCertificate]);

  return { certificate: data, isLoading, isError };
}
