import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { apiUrl, apiUrlTestingSystem } from "../utils";
import AuthContext from "../../contexts/auth-context";
import { milestoneTranslatedMap } from "../../components/pages/diagnostics/utils";
import { getFullName } from "../../utils/getFullName";
import { isObjectEmpty } from "../../utils/objects";

export const useSessions = ({ groupId = "", childId = "", diagnosticId = "" }) => {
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
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
          params: {
            group: groupId,
            child: childId,
            diagnostics: diagnosticId,
          },
        });
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return { sessions: data, isLoading, isError };
};

export const useSessionsWithQuestions = ({ diagnosticId, groupId = "", childId = "" }) => {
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
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
          params: {
            group: groupId,
            child: childId,
          },
        });
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return { data, isLoading, isError };
};

export const useConclusions = ({ diagnosticId, groupId = "", childId = "" }) => {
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
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
          params: {
            group: groupId,
            child: childId,
          },
        });
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId, diagnosticId]);

  return { data, isLoading, isError };
};

export const useVbmappSessions = ({ groupId = "", childId = "" }) => {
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
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
          params: {
            group: groupId,
            child: childId,
          },
        });
        setData(result?.data);
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId]);

  return { data, isLoading, isError };
};

export const useVbmappAndMainDiagnosticsSessions = ({ child = {}, group = {}, mainDiagnostics }) => {
  const diagnostics = [{ id: 0, name: "VB-MAPP" }, ...mainDiagnostics];
  const { sessions: diagnosticsSessions, isLoading: isSessionsLoading } = useSessions({
    childId: child.id,
    groupId: group.id,
  });
  const { data: vbmappSessions, isLoading: isVbmappSessionsLoading } = useVbmappSessions({
    childId: child.id,
    groupId: group.id,
  });
  const [sessions, setSessions] = useState([]);
  const isLoading = isSessionsLoading || isVbmappSessionsLoading;

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const modifiedSessions = diagnosticsSessions.map((session) => {
      const currentVbmappSession = vbmappSessions.find(
        (vbmappSession) => vbmappSession.full_name === session.full_name
      );
      const currentVbmappSessionResults = currentVbmappSession && { ...currentVbmappSession.results };
      return {
        ...session,
        results: {
          ...session.results,
          "VB-MAPP": currentVbmappSessionResults,
        },
      };
    });

    let hasUnhandledChild = false;
    if (!isObjectEmpty(group)) {
      if (
        !group.child_set.every((currentChild) =>
          modifiedSessions.some((session) => getFullName(currentChild) === session.full_name)
        )
      ) {
        hasUnhandledChild = true;
      }
    }

    if (!modifiedSessions.length || hasUnhandledChild) {
      if (!isObjectEmpty(child)) {
        modifiedSessions.push({
          id: 0,
          full_name: getFullName(child),
          results: vbmappSessions[0]?.results
            ? {
                "VB-MAPP": { ...vbmappSessions[0]?.results },
              }
            : {},
        });
      } else {
        modifiedSessions.push(
          ...vbmappSessions.map((session) => {
            // TODO находить детей по ID, а не по имени
            const sessionChild = group.child_set.find(
              (currentChild) => getFullName(currentChild) === session.full_name
            );
            return {
              id: session.id,
              full_name: getFullName(sessionChild),
              results: {
                "VB-MAPP": { ...session?.results },
              },
            };
          })
        );
      }
    }

    setSessions(modifiedSessions);
  }, [isLoading]);

  return [diagnostics, sessions, isLoading];
};

export const useVbmappDetails = ({ childId = "", groupId = "" }) => {
  const url = `${apiUrl}/vbmapps/details`;
  const [data, setData] = useState({});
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
            "Content-Type": "application/json",
            accept: "application/json",
            Authorization: `Token ${getToken()}`,
          },
          params: {
            group: groupId,
            child: childId,
          },
        });

        const modifiedSessions = Object.keys(milestoneTranslatedMap).map((milestone) => ({
          question: milestoneTranslatedMap[milestone],
          results: result?.data?.map((detail) => ({ child: detail.full_name, score: detail.results[milestone] })),
        }));
        const modifiedConclusions = result?.data?.map((detail) => ({
          child: detail.full_name,
          level: detail.results.summary.level,
          first_level_points: detail.results.summary.first_level_points,
          second_level_points: detail.results.summary.second_level_points,
          third_level_points: detail.results.summary.third_level_points,
        }));

        setData({ sessions: modifiedSessions, conclusions: modifiedConclusions });
      } catch (error) {
        invalidTokenHandler(error.response?.status);
        setIsError(true);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [groupId, childId]);

  return { data, isLoading, isError };
};
