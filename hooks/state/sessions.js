import {apiUrl, apiUrlTestingSystem} from "../utils";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../contexts/auth-context";
import axios from "axios";

export const useSessions = ({groupId = "", childId = "", diagnosticId = ""}) => {
  const url = `${apiUrlTestingSystem}/sessions/`;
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
          params: {
            group: groupId,
            child: childId,
            diagnostics: diagnosticId,
          }
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return {sessions: data, isLoading, isError};
}

export const useSessionsWithQuestions = ({diagnosticId, groupId = "", childId = ""}) => {
  const url = `${apiUrlTestingSystem}/sessions/${diagnosticId}`;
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
          params: {
            group: groupId,
            child: childId,
          }
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return {data, isLoading, isError};
}

export const useConclusions = ({diagnosticId, groupId = "", childId = ""}) => {
  const url = `${apiUrlTestingSystem}/conclusions/${diagnosticId}`;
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
          params: {
            group: groupId,
            child: childId,
          }
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return {data, isLoading, isError};
}

export const useVbmappSessions = ({groupId = "", childId = ""}) => {
  const url = `${apiUrl}/vbmapps/sessions`;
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
          params: {
            group: groupId,
            child: childId,
          }
        })
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId]);

  return {data, isLoading, isError};
}