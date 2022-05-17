import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useCreateParent = () => {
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
          
          const parent = await axios({
            method: 'POST',
            url: urlParent,
            body: JSON.stringify({
              first_name: '', 
              last_name: '', 
              patronymic: '', 
              role: '',
              address_official: '',
              address_real: '',
              work_company: '',
              work_position: '',
              phone: '',
            }),
            headers,
          });
          setData(parent.results);
  
        } catch (error) {
          setIsError(true);
        }
        setIsLoading(false);
      };
  
      fetchData();
    }, [urlParent]);
  
    return { parent: data, isLoading, isError };
}

export const useParent = ({ id }) => {
    const urlChild = `http://api-ds.a.uenv.ru/api/v1/children`;
    const urlParent = `http://api-ds.a.uenv.ru/api/v1/parents/`;

    const [data, setData] = useState([]);
    const [children, setChildren] = useState([]);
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
            const child = await axios({
              method: 'get',
              url: urlChild,
              params: { user: id },
              headers,
            });

            const parent = await axios({
              method: 'get',
              url: urlParent,
              params: { user: id },
              headers,
            });

            setData(
              parent?.data.results.map(item => ({...item, child: child?.data.results})),
            );

            setChildren(child?.data.results);
    
          } catch (error) {
            invalidTokenHandler(error.response.status)
            setIsError(true);
          }
          setIsLoading(false);
        };
    
        fetchData();
      }, [urlParent]);
    
      return { parents: data, children, isLoading, isError };
}
