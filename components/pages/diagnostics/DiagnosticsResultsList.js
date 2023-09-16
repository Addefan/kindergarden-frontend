import React from 'react';
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {DiagnosticResult} from "./DiagnosticResults";

const DiagnosticsResultsList = ({childId, diagnostics}) => {
  const {sessions, isLoading: isSessionsLoading} = useSessions({childId: childId});

  return !isSessionsLoading ? (
    <div>
      {diagnostics.map((diagnostic) => (
        <div className="mb-4" key={diagnostic.id}>
          <b>{diagnostic.name}</b>
          <DiagnosticResult childId={childId} diagnostic={diagnostic} diagnosticResult={sessions[0]?.results[diagnostic.name]} needRequest={false} />
        </div>
      ))}
    </div>
  ) : <Loader/>
};

export default DiagnosticsResultsList;