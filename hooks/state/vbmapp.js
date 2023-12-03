import { useContext, useEffect, useState } from 'react';
import axios from 'axios';

import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const useVbMappChild = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/`;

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

        setData({
          ...result?.data,
        });

      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    if(id) fetchData();
  }, [urlChild]);

  return { child: data, isLoading, isError };
};

export const useInfoVbMapp = ({ id }) => {

  const url = `${apiUrl}/vbmapps/`;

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
          url,
          params: {child: id},
          headers,
        });

        setData({
          ...result?.data?.results,
        });

      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    fetchData();
  }, [id]);

  return { vbmapps: data, isLoading, isError };
};

export const useVbMappData = ({ child_id, id }) => {

  const urlLvl1 = `${apiUrl}/vbmapps/levels/1/`
  const urlLvl2 = `${apiUrl}/vbmapps/levels/2/`
  const urlLvl3 = `${apiUrl}/vbmapps/levels/3/`
  const url = `${apiUrl}/vbmapps/`;

  const [data, setData] = useState({});
  const [infoData, setInfoData] = useState({});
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
          params: {child: child_id, id },
          headers,
        });

        const level1 = await axios({
          method: 'get',
          url: urlLvl1,
          params: { vbmapp__child: child_id },
          headers,
        });

        const level2 = await axios({
          method: 'get',
          url: urlLvl2,
          params: { vbmapp__child: child_id },
          headers,
        });

        const level3 = await axios({
          method: 'get',
          url: urlLvl3,
          params: { vbmapp__child: child_id },
          headers,
        });

        setInfoData({
          ...result?.data?.results,
        });

        setData({
          level1: level1?.data?.results,
          level2: level2?.data?.results,
          level3: level3?.data?.results
        });

      } catch (error) {
        invalidTokenHandler(error.response.status)
        setIsError(true);
      }
      setIsLoading(false);
    };

    if (child_id) {
      fetchData();
    }
  }, [child_id, id]);

  return { vbmappData: data, vbmapps: infoData, isLoading, isError };
};
