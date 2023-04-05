import {useContext, useState} from "react";
import {apiUrl} from "../utils";
import AuthContext from "../../contexts/auth-context";

export const useCreateLesson = ({ onSubmit, specialistId }) => {
    const url = `${apiUrl}/lesson/`;
    const [loading, setLoading] = useState(false);
    const {getToken} = useContext(AuthContext);

    const createLesson = async (lessonData) => {
        setLoading(true);

        fetch(
            url,
            {
                method: 'POST',
                body: JSON.stringify({...lessonData, specialist: specialistId}),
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
            else onSubmit()
            setLoading(false);
        })
    };

    return [createLesson, loading];
};

export const useUpdateLesson = ({ onSubmit, id, specialistId }) => {
  const url = `${apiUrl}/lesson/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateLesson = async (lessonData) => {
    setLoading(true);

    fetch(
      url,
      {
        method: 'PUT',
        body: JSON.stringify({...lessonData, specialist: specialistId}),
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
      else onSubmit()
      setLoading(false);
    })
  };

  return [updateLesson, loading];
};

export const useDeleteLesson = ({ id }) => {
  const url = `${apiUrl}/lesson/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const deleteLesson = async () => {
    setLoading(true);

    fetch(
      url,
      {
        method: 'DELETE',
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
      setLoading(false);
    })
  };

  return [deleteLesson, loading];
};

