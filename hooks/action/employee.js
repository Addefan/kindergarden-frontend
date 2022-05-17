import {useContext, useState} from "react";
import AuthContext from "contexts/auth-context";

import useNotifier from "../notifier";
import { apiUrl } from "../utils";

export const useCreateEmployeeData = ({ onSubmit, isEdit }) => {
  const urlEmployee = `${apiUrl}/profile/specialist/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);
  const { setError } = useNotifier();

  const createEmployeeData = async (employeeData) => {
    setLoading(true);

    fetch(
      urlEmployee,
      {
        method: isEdit ? 'PATCH' : 'POST',
        body: JSON.stringify({...employeeData, governmentachievements_set: [], results_set: []}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(response.ok) {
        console.log("hello")
        onSubmit()
      }
      else {
        const data = await response.json();
        console.log(setError)
        console.log(data)
        setError(data);
        console.log(data)
      }
      setLoading(false);
    })
  };

  return [createEmployeeData, loading];
}

export const useUpdateEmployee = ({ onSubmit }) => {
  const urlEmployee = `${apiUrl}/profile/specialist/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateEmployee = async (employeeData) => {
    setLoading(true);

    fetch(
      urlEmployee,
      {
        method: 'PATCH',
        body: JSON.stringify(employeeData),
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
      else onSubmit()
      setLoading(false);
    })
  };

  return [updateEmployee, loading];
}