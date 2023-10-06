import React from "react";
import {useSessionsWithQuestions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildrenDiagnosticTable = ({group, diagnostic}) => {
  const {data: sessions, isLoading} = useSessionsWithQuestions({groupId: group.id, diagnosticId: diagnostic.id});

  return isLoading ? <Loader/> :
    (
      <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} diagnosticHash={diagnostic.hash}/>
    )
};

export default ChildrenDiagnosticTable;