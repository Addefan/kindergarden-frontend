import {useContext, useState} from "react";
import AuthContext from "contexts/auth-context";
import useNotifier from "../notifier";

export const useCreateEmployeeData = ({ onSubmit, isEdit }) => {
  const urlEmployee = `http://api-ds.a.uenv.ru/api/v1/profile/specialist/`;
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
  const urlEmployee = `http://api-ds.a.uenv.ru/api/v1/profile/specialist/`;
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