import { useContext, useState }  from "react";

import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const useUpdateChild = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateChild = async (values) => {
    setLoading(true);

    fetch(
      urlChild,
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

  return [updateChild, loading];
}

export const useUpdateAnamnesis = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/anamnesis/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateAnamnesis = async (values) => {
    setLoading(true);

    fetch(
      urlChild,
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

  return [updateAnamnesis, loading];
}

export const useUpdateCertificate = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/birthCertificate/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateCertificate = async (values) => {
    setLoading(true);

    fetch(
      urlChild,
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

  return [updateCertificate, loading];
}