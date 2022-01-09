import { useContext, useEffect, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import axios from 'axios';

export const useCreateParent = ({}) => {
  const [loading, setLoading] = useState(false);
  const { setError } = useNotifier();
 
  const createParent = async ({ name, lastName, patronymic }) => {
    setLoading(true);
    fetch(
      'http://api-ds.a.uenv.ru/api/v1/parents/',
      {
        method: 'POST',
        body: JSON.stringify({ 
          first_name: name, 
          last_name: lastName, 
          patronymic: patronymic || '', 
          role: '',
          address_official: "Адрес пребывания",
          address_real: "Фактический адрес пребывания",
          work_company: 'Садик КФУ Мы вместе',
          work_position: 'Директор',
          phone: '+79123456789',
        }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
        },
      }
    ).then( async response => {
      if(response.ok) {
        const data = await response.json();
        const { token, user_id } = data;
        login(token);
        window.localStorage.setItem('user_id', user_id);
        window.localStorage.setItem('accessToken', token);
        onSubmit();
      }
      else if(response.status === 401) {
        setError('Неверный логин или пароль, проверьте правильность введенных данных')
      }
      else {
        setError('Что-то пошло не так, попробуйте снова')
      }
      setLoading(false);
    })
  }
  return { loading, createParent };
};

export const useParent = ({ id }) => {
    const urlChild = `http://api-ds.a.uenv.ru/api/v1/children/`;
    const urlParent = `http://api-ds.a.uenv.ru/api/v1/parents/`;

    const [data, setData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const { getToken } = useContext(AuthContext);
    console.log('use parent');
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
    
            console.log(parent);

            setData({
              parents: parent?.data.results,
              child: child?.data.results,
            });
    
          } catch (error) {
            setIsError(true);
          }
          setIsLoading(false);
        };
    
        fetchData();
      }, [urlParent]);
    
      return { data, isLoading, isError };
}