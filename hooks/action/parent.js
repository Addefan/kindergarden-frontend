import { useContext, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import useNotifier from '../notifier';

export const useCreateParent = ({ onSubmit }) => {
  const urlParent = `http://api-ds.a.uenv.ru/api/v1/parents/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const { setError } = useNotifier();

  const updateParent = async ({ work_company, work_position, phone, address_official, address_real, role, first_name, last_name, patronymic }) => {
    setLoading(true);

    fetch(
      urlParent,
      {
        method: 'POST',
        body: JSON.stringify({ work_position, work_company, phone, address_official, address_real, role, first_name, last_name, patronymic}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        onSubmit()
      }
      else {
        const data = await response.json();
        setError(data);
        console.log(data)
      }
      setLoading(false);
    })
  };

  return [updateParent, loading];
}

export const useUpdateParent = ({ id }) => {
  const urlParent = `http://api-ds.a.uenv.ru/api/v1/parents/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateParent = async ({ work_company, work_position, phone, address_official, address_real }) => {
    setLoading(true);

    fetch(
      urlParent,
      {
        method: 'PATCH',
        body: JSON.stringify({ work_position, work_company, phone, address_official, address_real}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(!response.ok) {
        const data = await response.json();
        console.log(data)
      }
      setLoading(false);
    })
  };

  return [updateParent, loading];
}