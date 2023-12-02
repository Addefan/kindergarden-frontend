import {useContext, useState} from "react";
import AuthContext from 'contexts/auth-context';
import { apiUrl } from "../utils";

export const useCreateFeedback = () => {
  const url = `${apiUrl}/feedback/`;
  const [loading, setLoading] = useState(false);
  const { getToken } = useContext(AuthContext);

  const createFeedback = async (feedback) => {
    setLoading(true);

    fetch(
      url,
      {
        method: 'POST',
        body: JSON.stringify(feedback),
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
      else window.location.reload(); // TODO убрать этот костыль
      setLoading(false);
    })
  };

  return [createFeedback, loading];
}