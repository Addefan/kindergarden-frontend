import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';
import {apiUrl, apiUrlTestingSystem} from '../utils';

export const useChildren = ( ) => {
  const urlChildren = `${apiUrl}/children/`;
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
          url: urlChildren,
          headers,
        });

        setData(result?.data);


      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
        console.log(error)
      }
      setIsLoading(false);
    };

    fetchData();
  }, [urlChildren]);

  return { children: data, isLoading, isError };
};

export const useChild = ({ id }) => {
  const urlChild = `${apiUrl}/children/${  id  }/`;
  const urlApplication = `${apiUrl}/children/application/`;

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

        setData({
          ...result?.data,
          parent: result?.data?.user?.parent_set,
          application: application?.data?.results,
          attended: result?.data?.group_visits,
          notAttended: result?.data?.group_truancies,
          individualAttended: result?.data?.individual_visits,
          individualNotAttended: result?.data?.individual_truancies,
        });


      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
        console.log(error)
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

export const useRadarChartData = ({ id }) => {
  const url = `${apiUrlTestingSystem}/radarChart/`;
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
          method: "get",
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
          params: {child_id: id},
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error?.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    if (id) {
      fetchData();
    }
  }, [url, id]);

  return {data, isLoading, isError};
}

export const useRadarChartVbmappData = ({ id }) => {
  const url = `${apiUrl}/vbmapps/radar_chart`;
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
          method: "get",
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
          params: {child_id: id},
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error?.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    if (id) {
      fetchData();
    }
  }, [url, id]);

  return {data, isLoading, isError};
}