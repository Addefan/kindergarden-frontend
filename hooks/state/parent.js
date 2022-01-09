import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useParent = ({ id }) => {

    const urlChild = `http://api-ds.a.uenv.ru/api/v1/children/`;
    const urlParent = `http://api-ds.a.uenv.ru/api/v1/parents/`;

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
            const child = await axios({
              method: 'get',
              url: urlChild,
              headers,
            });

            const parent = await axios({
              method: 'get',
              url: urlParent,
              params: { user: id },
              headers,
            });
    
            setData({
              ...parent?.data.results[0],
              child: child.data.results[0],
            });
    
          } catch (error) {
            setIsError(true);
          }
          setIsLoading(false);
        };
    
        fetchData();
      }, [urlParent]);
    
      return { parent: data, isLoading, isError };
}