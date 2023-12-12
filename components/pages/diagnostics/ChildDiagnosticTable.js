import React from "react";
import { useConclusions, useSessionsWithQuestions } from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildDiagnosticTable = ({ child, diagnostic }) => {
  const { data: sessions, isLoading: isSessionsLoading } = useSessionsWithQuestions({
    childId: child.id,
    diagnosticId: diagnostic.id,
  });
  const { data: conclusions, isLoading: isConclusionsLoading } = useConclusions({
    childId: child.id,
    diagnosticId: diagnostic.id,
  });

  return isSessionsLoading || isConclusionsLoading ? (
    <Loader />
  ) : (
    <DiagnosticsQuestionsTable
      sessions={sessions}
      childrenList={[child]}
      diagnosticHash={diagnostic.hash}
      conclusions={conclusions}
    />
  );
};

export default ChildDiagnosticTable;
