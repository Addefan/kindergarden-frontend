import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticsQuestionsTable from "@/components/diagnostics/DiagnosticsQuestionsTable.jsx";
import { useEffect, useState } from "react";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getSessionsWithQuestionsApi } from "@/api/state/sessions.js";
import { getConclusionsApi } from "@/api/state/conclusions.js";

const ChildDiagnosticTable = ({ child, diagnostic }) => {
  const [sessions, setSessions] = useState([]);
  const [conclusions, setConclusions] = useState([]);

  const [fetchSessions, isSessionsLoading] = useLoaderAndErrors(getSessionsWithQuestionsApi);
  const [fetchConclusions, isConclusionsLoading] = useLoaderAndErrors(getConclusionsApi);

  useEffect(() => {
    (async () => {
      const conclusions = await fetchConclusions({
        childId: child.id,
        diagnosticId: diagnostic.id,
      });
      setConclusions(conclusions);
    })();
  }, [child.id, diagnostic.id]);

  useEffect(() => {
    (async () => {
      const sessions = await fetchSessions({ childId: child.id, diagnosticId: diagnostic.id });
      setSessions(sessions);
    })();
  }, [child.id, diagnostic.id]);

  return isSessionsLoading || isConclusionsLoading ?
    <Loader /> :
    <DiagnosticsQuestionsTable
      sessions={sessions}
      childrenList={[child]}
      diagnosticHash={diagnostic.hash}
      conclusions={conclusions}
    />
};

export default ChildDiagnosticTable;
