import {apiUrl} from "../utils";
import {useContext, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";
import {iso8601ToDatetimeLocal} from "../../utils/date";

export const useCreateEvent = () => {
  const url = `${apiUrl}/event/`;
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  const createEvent = async ({ title, description, started_at, ended_at }) => {
    const headers = {
      'Content-Type': 'application/json',
      'accept': 'application/json',
      'Authorization': `Token ${getToken()}`,
    }

    setIsError(false);
    setIsLoading(true);
    try {
      const result = await axios.post(url, {title, description, started_at, ended_at}, { headers });
      setIsLoading(false);
      return {
        ...result?.data,
        started_at: iso8601ToDatetimeLocal(result?.data?.started_at),
        ended_at: iso8601ToDatetimeLocal(result?.data?.ended_at),
      };
    } catch (error) {
      invalidTokenHandler(error.response.status);
      setIsError(true);
      setIsLoading(false);
    }
  };

  return { createEvent, isEventCreatingLoading: isLoading, isEventCreatingError: isError };
}
