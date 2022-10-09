import { useContext, useState }  from "react";
import axios from "axios";
import FormData from "form-data";
import AuthContext from 'contexts/auth-context';
import { apiUrl } from '../utils';

export const useUpdatePmpk = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/`;
  const { getToken } = useContext(AuthContext);

  const updatePmpk = async (values) => {
    const fd = new FormData();
    fd.append('pmpk', values.pmpk);

    const headers = {
      'Content-Type': 'application/json',
      'accept': 'application/json',
      'Authorization': `Token ${getToken()}`,
    }

    await axios.patch(urlChild, fd, { headers });
  };

  return [updatePmpk];
}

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


export const useUpdateCertificateScan = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/`;
  const { getToken } = useContext(AuthContext);

  const updateScan = async (values) => {
    const fd = new FormData();
    fd.append('birth_certificate_scan', values.birth_certificate_scan);

    const headers = {
      'Content-Type': 'application/json',
      'accept': 'application/json',
      'Authorization': `Token ${getToken()}`,
    }

    await axios.patch(urlChild, fd, { headers });
  };

  return [updateScan];
}

export const useUpdateAnamnesisScan = ({ id }) => {
  const urlChild = `${apiUrl}/children/${id}/`;
  const { getToken } = useContext(AuthContext);

  const updateScan = async (values) => {
    const fd = new FormData();
    fd.append('medcomission_scan', values.medcomission_scan);

    const headers = {
      'Content-Type': 'application/json',
      'accept': 'application/json',
      'Authorization': `Token ${getToken()}`,
    }

    await axios.patch(urlChild, fd, { headers });
  };

  return [updateScan];
}