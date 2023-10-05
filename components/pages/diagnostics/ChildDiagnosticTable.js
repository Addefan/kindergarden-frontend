import React from "react";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildDiagnosticTable = ({childId, diagnostic}) => {
  const {sessions, isLoading} = useSessions({childId, diagnosticId: diagnostic.id});

  return isLoading ? <Loader/> :
    (
      <DiagnosticsQuestionsTable sessions={sessions}/>
    )
};

export default ChildDiagnosticTable;