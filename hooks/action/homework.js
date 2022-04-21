import {useContext, useState} from "react";
import AuthContext from "../../contexts/auth-context";

export const useCreateTask = ({ onSubmit, date, group }) => {
  const urlEmployee = `http://api-ds.a.uenv.ru/api/v1/groupTasks/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const createTask = async (taskData) => {
    setLoading(true);

    fetch(
      urlEmployee,
      {
        method: 'POST',
        body: JSON.stringify({ ...taskData, date, group, taskfile_set: [] }),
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

  return [createTask, loading];
}

export const useUpdateTask = ({ onSubmit, date, group, id }) => {
  const urlEmployee = `http://api-ds.a.uenv.ru/api/v1/groupTasks/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateTask = async (taskData) => {
    setLoading(true);

    fetch(
      urlEmployee,
      {
        method: 'PUT',
        body: JSON.stringify({ ...taskData, date, group, taskfile_set: [] }),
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

  return [updateTask, loading];
}