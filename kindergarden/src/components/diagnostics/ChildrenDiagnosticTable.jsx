import { useEffect, useState } from "react";
import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticsQuestionsTable from "@/components/diagnostics/DiagnosticsQuestionsTable.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSessionsWithQuestionsApi } from "@/api/state/sessions.js";
import { getConclusionsApi } from "@/api/state/conclusions.js";

// TODO убрать дублирование кода с Child... Можно разрулить через параметры
const ChildrenDiagnosticTable = ({ group, diagnostic }) => {
  const [sessions, setSessions] = useState([]);
  const [conclusions, setConclusions] = useState([]);

  const [fetchSessions, isSessionsLoading] = useLoaderAndErrors(getSessionsWithQuestionsApi);
  const [fetchConclusions, isConclusionsLoading] = useLoaderAndErrors(getConclusionsApi);

  useEffect(() => {
    (async () => {
      const sessions = await fetchSessions({ groupId: group.id, diagnosticId: diagnostic.id });
      setSessions(sessions);
    })();
  }, [group.id, diagnostic.id]);

  useEffect(() => {
    (async () => {
      const conclusions = await fetchConclusions({
        groupId: group.id,
        diagnosticId: diagnostic.id,
      });
      setConclusions(conclusions);
    })();
  }, [group.id, diagnostic.id]);

  return isSessionsLoading || isConclusionsLoading ?
    <Loader /> :
    <DiagnosticsQuestionsTable
      sessions={sessions}
      childrenList={group.child_set}
      diagnosticHash={diagnostic.hash}
      conclusions={conclusions}
    />
};

export default ChildrenDiagnosticTable;
