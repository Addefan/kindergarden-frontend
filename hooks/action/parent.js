import { useContext, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import useNotifier from '../notifier';
import { apiUrl } from '../utils';

export const useCreateParent = ({ onSubmit }) => {
  const urlParent = `${apiUrl}/parents/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const { setError } = useNotifier();

  const updateParent = async (data) => {
    setLoading(true);

    fetch(
      urlParent,
      {
        method: 'POST',
        body: JSON.stringify(data),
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

export const useUpdateParent = ({ role }) => {
  const urlParent = `${apiUrl}/parents/${role}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateParent = async (values) => {
    setLoading(true);

    fetch(
      urlParent,
      {
        method: 'PUT',
        body: JSON.stringify(values),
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