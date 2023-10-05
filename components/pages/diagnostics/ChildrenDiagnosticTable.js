import React from "react";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildrenDiagnosticTable = ({group, diagnostic}) => {
  const {sessions, isLoading} = useSessions({groupId: group.id, diagnosticId: diagnostic.id});

  return isLoading ? <Loader/> :
    (
      <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} diagnosticHash={diagnostic.hash}/>
    )
};

export default ChildrenDiagnosticTable;