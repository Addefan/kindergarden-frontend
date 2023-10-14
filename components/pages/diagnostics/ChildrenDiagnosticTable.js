import React from "react";
import {useConclusions, useSessionsWithQuestions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildrenDiagnosticTable = ({group, diagnostic}) => {
  const {data: sessions, isLoading: isSessionsLoading} = useSessionsWithQuestions({groupId: group.id, diagnosticId: diagnostic.id});
  const {data: conclusions, isLoading: isConclusionsLoading} = useConclusions({groupId: group.id, diagnosticId: diagnostic.id});

  return (isSessionsLoading || isConclusionsLoading) ? <Loader/> :
    (
      <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} diagnosticHash={diagnostic.hash} conclusions={conclusions} />
    )
};

export default ChildrenDiagnosticTable;