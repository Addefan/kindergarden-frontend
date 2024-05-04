import Loader from "@/components/UI/loader/Loader.jsx";
import DiagnosticsQuestionsTable from "@/components/diagnostics/DiagnosticsQuestionsTable.jsx";
import { useLoaderAndErrors } from "@/hooks/api.js";
import { getVbmappDetailsApi } from "@/api/state/vbmapp.js";
import { useEffect, useState } from "react";

const ChildVbmappTable = ({ child }) => {
  const [getVbmappDetails, isSessionsLoading] = useLoaderAndErrors(getVbmappDetailsApi);
  const [sessions, setSessions] = useState([]);
  const [conclusions, setConclusions] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getVbmappDetails({ childId: child.id });
      setSessions(data.sessions);
      setConclusions(data.conclusions);
    })();
  }, [child.id]);

  return isSessionsLoading ?
    <Loader /> :
    <DiagnosticsQuestionsTable sessions={sessions} childrenList={[child]} conclusions={conclusions} />
};

export default ChildVbmappTable;
