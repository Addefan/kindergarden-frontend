import { useEffect, useState } from "react";
import { isObjectEmpty } from "@/services/objects.js";
import { getFullName } from "@/services/getFullName.js";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSessionsApi } from "@/api/state/sessions.js";
import { getVbmappSessionsApi } from "@/api/state/vbmapp.js";

export const useVbmappAndMainDiagnosticsSessions = ({ child = {}, group = {}, mainDiagnostics }) => {
  const diagnostics = [{ id: 0, name: "VB-MAPP" }, ...mainDiagnostics];

  const [diagnosticsSessions, setDiagnosticsSessions] = useState([]);
  const [vbmappSessions, setVbmappSessions] = useState([]);

  const [fetchDiagnosticsSessions, isSessionsLoading] = useLoaderAndErrors(getSessionsApi);
  const [fetchVbmappSessions, isVbmappSessionsLoading] = useLoaderAndErrors(getVbmappSessionsApi);

  const [sessions, setSessions] = useState([]);
  const isLoading = isSessionsLoading || isVbmappSessionsLoading;

  useEffect(() => {
    (async () => {
      const vbmappSessions = await fetchVbmappSessions({
        childId: child.id,
        groupId: group.id,
      });
      setVbmappSessions(vbmappSessions);
    })();
  }, [child.id, group.id]);

  useEffect(() => {
    (async () => {
      const diagnosticsSessions = await fetchDiagnosticsSessions({
        childId: child.id,
        groupId: group.id,
      });
      setDiagnosticsSessions(diagnosticsSessions);
    })();
  }, [child.id, group.id]);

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
