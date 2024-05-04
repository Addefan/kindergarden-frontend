import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticsQuestionsTable from "@/components/diagnostics/DiagnosticsQuestionsTable.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getVbmappDetailsApi } from "@/api/state/vbmapp.js";
import { useEffect, useState } from "react";

const ChildrenDiagnosticTable = ({ group }) => {
  const [getVbmappDetails, isSessionsLoading] = useLoaderAndErrors(getVbmappDetailsApi);
  const [sessions, setSessions] = useState([]);
  const [conclusions, setConclusions] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getVbmappDetails({ groupId: group.id });
      console.log("DATA", data);
      setSessions(data.sessions);
      setConclusions(data.conclusions);
    })();
  }, [group.id]);

  return isSessionsLoading ?
    <Loader /> :
    <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} conclusions={conclusions} />
};

export default ChildrenDiagnosticTable;
