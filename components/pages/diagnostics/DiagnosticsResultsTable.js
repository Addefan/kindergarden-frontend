import React from 'react';
import {useDiagnostics} from "../../../hooks/state/diagnostics";
import {useSessions} from "../../../hooks/state/sessions";

const DiagnosticsResultsTable = ({ groupId }) => {
  const { diagnostics, isLoading: isDiagnosticsLoading, isError: isDiagnosticsError } = useDiagnostics();
  const {sessions, isLoading: isSessionsLoading, isError: isSessionsError} = useSessions(groupId);

  return (
    <div className="overflow-auto">
      <table className="table table-light table-bordered">
        <thead>
          <tr>
            <th></th>
            {diagnostics.map((diagnostic) => (
              <th key={diagnostic.id}>{diagnostic.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
        {sessions.map((session) => (
          <tr>
            <th>{session.full_name}</th>
            {diagnostics.map((diagnostic) => (
              <td>{session.results[diagnostic.name] ? session.results[diagnostic.name].result: "Тестирование ещё не пройдено"}</td>
            ))}
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
};

export default DiagnosticsResultsTable;