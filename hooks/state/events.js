import {apiUrl} from "../utils";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";
import {iso8601ToDatetimeLocal} from "../../utils/date";

export const useEvents = () => {
  const url = `${apiUrl}/event/`;
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const { getToken, invalidTokenHandler } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const result = await axios({
          method: "get",
          url,
          headers: {
            'Content-Type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Token ${getToken()}`,
          },
        })
        setData(
          result?.data?.results.map(event => ({
            ...event,
            start: iso8601ToDatetimeLocal(event.started_at),
            end: iso8601ToDatetimeLocal(event.ended_at),
            started_at: undefined,
            ended_at: undefined,
          }))
        );
      } catch (error) {
        invalidTokenHandler(error.response.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [url]);

  return {events: data, isEventsLoading: isLoading, isEventsError: isError};
}