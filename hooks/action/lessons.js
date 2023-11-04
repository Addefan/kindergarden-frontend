import {useContext, useState} from "react";
import {apiUrl} from "../utils";
import AuthContext from "../../contexts/auth-context";
import useNotifier from "../notifier";

export const useCreateLesson = ({ onSubmit }) => {
    const url = `${apiUrl}/lesson/`;
    const [isLoading, setIsLoading] = useState(false);
    const {getToken} = useContext(AuthContext);
    const [errors, setErrors] = useState(false);

    const createLesson = async (lessonData) => {
        setIsLoading(true);
        const jsonData = lessonData.is_individual ?
            JSON.stringify({...lessonData, group: undefined, child: +lessonData.child || undefined}) :
            JSON.stringify({...lessonData, child: undefined, group: +lessonData.group || undefined});


        fetch(
            url,
            {
                method: 'POST',
                body: jsonData,
                headers: {
                    'Content-Type': 'application/json',
                    'accept': 'application/json',
                    'Authorization': `Token ${getToken()}`,
                },
            }
        ).then(async response => {
            if (!response.ok) {
                const data = await response.json();
                if (data.non_field_errors) {
                    alert(data.non_field_errors);
                }
                console.log(data);
            }
            else onSubmit()
            setIsLoading(false);
        })
    };

    return [createLesson, isLoading];
};

export const useUpdateLesson = ({ onSubmit, id }) => {
  const url = `${apiUrl}/lesson/${id}/`;
  const [isLoading, setIsLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const updateLesson = async (lessonData) => {
    setIsLoading(true);

    const jsonData = lessonData.is_individual ?
        JSON.stringify({...lessonData, group: undefined, child: lessonData.child}) :
        JSON.stringify({...lessonData, child: undefined, group: lessonData.group});

    fetch(
      url,
      {
        method: 'PUT',
        body: jsonData,
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json',
          'Authorization': `Token ${getToken()}`,
        },
      }
    ).then( async response => {
      if(!response.ok) {
        const data = await response.json();
        if (data.non_field_errors) {
                alert(data.non_field_errors);
            }
        console.log(data);
      }
      else onSubmit()
      setIsLoading(false);
    })
  };

  return [updateLesson, isLoading];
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

export const useCreateOOD = ({ lessonId }) => {
    const url = `${apiUrl}/lesson/${lessonId}/educational_activities/`;
    const [loading, setLoading] = useState(false);
    const {getToken} = useContext(AuthContext);

    const createOOD = async (areaData) => {
        console.log(areaData)
        setLoading(true);
        // const jsonData = lessonData.is_individual ?
        //     JSON.stringify({...lessonData, group: undefined, child: [+lessonData.child]}) :
        //     JSON.stringify({...lessonData, child: undefined, group: [+lessonData.group]});


        fetch(
            url,
            {
                method: 'POST',
                body: JSON.stringify([areaData]),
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
            else window.location.reload();
            setLoading(false);
        })
    };

    return [createOOD, loading];
};

export const useDeleteOOD = ({ lessonId, id }) => {
  const url = `${apiUrl}/lesson/${lessonId}/educational_activities/${id}/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const deleteOOD = async () => {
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
      else window.location.reload();
      setLoading(false);
    })
  };

  return [deleteOOD, loading];
};

