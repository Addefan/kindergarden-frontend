import {useContext, useState} from "react";
import FormData from "form-data";
import AuthContext from "contexts/auth-context";
import axios from "axios";

export const useCreateTask = ({ onSubmit, date, group }) => {
  const urlEmployee = `http://api-ds.a.uenv.ru/api/v1/groupTasks/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const headers = {
    'Content-Type': 'application/json',
    'accept': 'application/json',
    'Authorization': `Token ${getToken()}`,
  };

  const createTask = async (taskData) => {
    setLoading(true);
    let taskfile_set = [];

    // eslint-disable-next-line no-restricted-syntax
    for(const file of Object.values(taskData.files || {})) {
      const fd = new FormData();
      fd.append('file', file);
      // eslint-disable-next-line no-await-in-loop
      const response = await axios.post('http://api-ds.a.uenv.ru/api/v1/taskFiles/', fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }

    fetch(
      urlEmployee,
      {
        method: 'POST',
        body: JSON.stringify({ ...taskData, date, group, taskfile_set }),
        headers,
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

  const headers = {
    'Content-Type': 'application/json',
    'accept': 'application/json',
    'Authorization': `Token ${getToken()}`,
  };

  const updateTask = async (taskData) => {
    setLoading(true);

    let taskfile_set = [];
    const filesIds = taskData.taskfile_set.map(({ id: fileId }) => fileId);


    // eslint-disable-next-line no-restricted-syntax
    for(const file of Object.values(taskData.files || {})) {
      const fd = new FormData();
      fd.append('file', file);
      // eslint-disable-next-line no-await-in-loop
      const response = await axios.post('http://api-ds.a.uenv.ru/api/v1/taskFiles/', fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }

    fetch(
      urlEmployee,
      {
        method: 'PUT',
        body: JSON.stringify({ ...taskData, date, group, taskfile_set: [...filesIds, ...taskfile_set] }),
        headers,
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