import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticsQuestionsTable from "@/components/diagnostics/DiagnosticsQuestionsTable.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getVbmappDetailsApi } from "@/api/state/vbmapp.js";
import { useEffect, useState } from "react";

const ChildrenDiagnosticTable = ({ group }) => {
  const [fetchVbDetails, isSessionsLoading] = useLoaderAndErrors(getVbmappDetailsApi);
  const [sessions, setSessions] = useState([]);
  const [conclusions, setConclusions] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await fetchVbDetails({ groupId: group.id });
      setSessions(data.sessions);
      setConclusions(data.conclusions);
    })();
  }, []);

  return isSessionsLoading ? (
    <Loader />
  ) : (
    <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} conclusions={conclusions} />
  );
};

export default ChildrenDiagnosticTable;
