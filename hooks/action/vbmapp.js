import { useContext, useState } from 'react';
import AuthContext from 'contexts/auth-context';
import moment from 'moment';
import { apiUrl } from '../utils';

export const useCreateVbmappInfo = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const createVbMappInfo = async ({ age, color, child_id }) => {
    setLoading(true);

    fetch(
      `${apiUrl}/vbmapps/`,
      {
        method: 'POST',
        body: JSON.stringify({ child_age: age, test_date: moment().format("YYYY-MM-DD"), color, child: +child_id }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        const data1 = await response.json();
        onSubmit(data1);
      }
      else {
        const data = await response.json();
        console.log(data)
      }
      setLoading(false);
    })
  };

  return { loading, createVbMappInfo };
}

export const useSaveVbmappData = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const urlLvl1 = `${apiUrl}/vbmapps/levels/1/`
  const urlLvl2 = `${apiUrl}/vbmapps/levels/2/`
  const urlLvl3 = `${apiUrl}/vbmapps/levels/3/`

  const saveVbmappData = async ({ data, vbmapp }) => {
    setLoading(true);
    let sendingData = [];

    data.forEach(({ columns }) => {
      let send = {};
      Object.keys(columns).forEach((item) => {
         send = {...send, [item]: parseInt(columns[item].value, 2)}
      });
      sendingData = [...sendingData, send];
    })
    // TODO посылать 3 запроса в параллели
    // TODO убрать then(), как так используется await
    await fetch(
      urlLvl1,
      {
        method: 'POST',
        body: JSON.stringify({
         ...sendingData[0],
          vbmapp,
        }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(!response.ok) {
        const error = await response.json();
        console.log(error)
      }
    });

    await fetch(
      urlLvl2,
      {
        method: 'POST',
        body: JSON.stringify({
          ...sendingData[1],
          vbmapp,
        }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(!response.ok) {
        const error = await response.json();
        console.log(error)
      }
    });

    await fetch(
      urlLvl3,
      {
        method: 'POST',
        body: JSON.stringify({
          ...sendingData[2],
          vbmapp,
        }),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        onSubmit(null);
      }
      else {
        const error = await response.json();
        console.log(error)
      }
      setLoading(false);
    })
  };

  return { loading, saveVbmappData };
}

export const useSaveColor = () => {
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const saveColor = async ({ color, vbmapp }) => {
    setLoading(true);

    fetch(
      `${apiUrl}/vbmapps/${  vbmapp?.id  }/`,
      {
        method: 'PUT',
        body: JSON.stringify({ ...vbmapp, color }),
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

  return { loading, saveColor };
}