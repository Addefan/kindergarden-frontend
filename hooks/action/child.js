import {useContext, useState}  from "react";
import AuthContext from "../../contexts/auth-context";

export const useUpdateChild = ({ id }) => {
  const urlChild = `http://api-ds.a.uenv.ru/api/v1/children/${id}/`;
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
  const urlChild = `http://api-ds.a.uenv.ru/api/v1/children/${id}/anamnesis/`;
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