import {useContext, useState} from "react";
import FormData from "form-data";
import AuthContext from "contexts/auth-context";
import axios from "axios";
import { apiUrl } from "../utils";

export const useCreateTask = ({ onSubmit, date, group }) => {
  const [loading, setLoading] = useState(false);

  const url = `${apiUrl}/groupTasks/`;
  const fileUrl = `${apiUrl}/taskFiles/`;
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
      const response = await axios.post(fileUrl, fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }

    fetch(
      url,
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
  const [loading, setLoading] = useState(false);

  const url = `${apiUrl}/groupTasks/${id}/`;
  const fileUrl = `${apiUrl}/taskFiles/`;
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
      const response = await axios.post(fileUrl, fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }
    
    // TODO с какого перепуга тут fetch взялся, надо axios использовать
    fetch(
      url,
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

export const useUpdateCourseTask = ({ onSubmit, date, course, id }) => {
  const [loading, setLoading] = useState(false);

  const url = `${apiUrl}/courseTasks/${id}/`;
  const fileUrl = `${apiUrl}/taskFiles/`;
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
      const response = await axios.post(fileUrl, fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }

    fetch(
      url,
      {
        method: 'PUT',
        body: JSON.stringify({ ...taskData, date, course, taskfile_set: [...filesIds, ...taskfile_set] }),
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

export const useCreateCourseTask = ({ onSubmit, date, course, course_event }) => {
  const [loading, setLoading] = useState(false);

  const url = `${apiUrl}/courseTasks/`;
  const fileUrl = `${apiUrl}/taskFiles/`;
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
      const response = await axios.post(fileUrl, fd, { headers });
      taskfile_set = [...taskfile_set, response.data.id];
    }

    fetch(
      url,
      {
        method: 'POST',
        body: JSON.stringify({ ...taskData, date, course, taskfile_set, course_event }),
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

export const useCreateMart = ({ childId, taskId, onSubmit }) => {
  const url = `${apiUrl}/groupTasks/${taskId}/setMark/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const headers = {
    'Content-Type': 'application/json',
    'accept': 'application/json',
    'Authorization': `Token ${getToken()}`,
  };

  const createMark = async (markData) => {
    setLoading(true);

    fetch(
      url,
      {
        method: 'POST',
        body: JSON.stringify({ ...markData, child: +childId, task: taskId }),
        headers,
      }
    ).then( async response => {
      if(!response.ok) {
        const data = await response.json();
        console.log(data)
      }
      else onSubmit();
      setLoading(false);
    })
  };

  return [createMark, loading];
};

export const useCreateHomework = ({onSubmit, lessonId}) => {
    const url = `${apiUrl}/homeWork/`;
    const [loading, setLoading] = useState(false);
    const {getToken} = useContext(AuthContext);

    const createHomework = async (homeworkData) => {
        setLoading(true);

        fetch(
            url,
            {
                method: 'POST',
                body: JSON.stringify({...homeworkData, lesson: lessonId}),
                headers: {
                    'Content-Type': 'application/json',
                    'accept': 'application/json',
                    'Authorization': `Token ${getToken()}`,
                },
            }
        ).then(async response => {
            if (!response.ok) {
                const data = await response.json();
                console.log(data);
            }
            else onSubmit();
            setLoading(false);
        })
    };

    return [createHomework, loading];
};

export const useUpdateHomework = ({ onSubmit, id, lessonId }) => {
  const url = `${apiUrl}/homeWork/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateHomework = async (homeworkData) => {
    setLoading(true);

    fetch(
      url,
      {
        method: 'PUT',
        body: JSON.stringify({...homeworkData, lesson: lessonId}),
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(!response.ok) {
        const data = await response.json();
        console.log(data);
      }
      else onSubmit();
      setLoading(false);
    })
  };

  return [updateHomework, loading];
};
