import React from "react";
import {useSessionsWithQuestions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildDiagnosticTable = ({child, diagnostic}) => {
  const {data: sessions, isLoading} = useSessionsWithQuestions({childId: child.id, diagnosticId: diagnostic.id});

  return isLoading ? <Loader/> :
    (
      <DiagnosticsQuestionsTable sessions={sessions} childrenList={[child]} />
    )
};

export default ChildDiagnosticTable;