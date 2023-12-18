import React from "react";
import { useVbmappDetails } from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildrenDiagnosticTable = ({ group }) => {
  const { data, isLoading: isSessionsLoading } = useVbmappDetails({ groupId: group.id });

  return isSessionsLoading ? (
    <Loader />
  ) : (
    <DiagnosticsQuestionsTable sessions={data.sessions} childrenList={group.child_set} conclusions={data.conclusions} />
  );
};

export default ChildrenDiagnosticTable;
