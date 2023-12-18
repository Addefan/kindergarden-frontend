import { useContext, useState } from "react";
import axios from "axios";
import { apiUrl } from "../utils";
import AuthContext from "../../contexts/auth-context";

export const useCreateEvent = () => {
  const url = `${apiUrl}/event/`;
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  const createEvent = async ({ title, description, started_at, ended_at }) => {
    const headers = {
      "Content-Type": "application/json",
      accept: "application/json",
      Authorization: `Token ${getToken()}`,
    };

    setIsError(false);
    setIsLoading(true);
    try {
      const result = await axios.post(url, { title, description, started_at, ended_at }, { headers });
      setIsLoading(false);
      return {
        ...result?.data,
        started_at: new Date(result?.data?.started_at),
        ended_at: new Date(result?.data?.ended_at),
      };
    } catch (error) {
      invalidTokenHandler(error?.response?.status);
      setIsError(true);
      setIsLoading(false);
      return {};
    }
  };

  return { createEvent, isEventCreatingLoading: isLoading, isEventCreatingError: isError };
};

export const useUpdateEvent = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  const updateEvent = async ({ id, title, description, started_at, ended_at }) => {
    const url = `${apiUrl}/event/${id}/`;
    const headers = {
      "Content-Type": "application/json",
      accept: "application/json",
      Authorization: `Token ${getToken()}`,
    };

    setIsError(false);
    setIsLoading(true);
    try {
      const result = await axios.put(url, { title, description, started_at, ended_at }, { headers });
      setIsLoading(false);
      return {
        ...result?.data,
        started_at: new Date(result?.data?.started_at),
        ended_at: new Date(result?.data?.ended_at),
      };
    } catch (error) {
      invalidTokenHandler(error?.response?.status);
      setIsError(true);
      setIsLoading(false);
      return {};
    }
  };

  return { updateEvent, isEventUpdatingLoading: isLoading, isEventUpdatingError: isError };
};

export const useDeleteEvent = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  const deleteEvent = async ({ id }) => {
    const url = `${apiUrl}/event/${id}/`;
    const headers = {
      "Content-Type": "application/json",
      accept: "application/json",
      Authorization: `Token ${getToken()}`,
    };

    setIsError(false);
    setIsLoading(true);
    try {
      await axios.delete(url, { headers });
    } catch (error) {
      invalidTokenHandler(error?.response?.status);
      setIsError(true);
    }
    setIsLoading(false);
  };

  return { deleteEvent, isEventDeletingLoading: isLoading, isEventDeletingError: isError };
};
