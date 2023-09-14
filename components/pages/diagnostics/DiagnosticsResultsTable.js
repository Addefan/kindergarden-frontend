import React from 'react';
import {useDiagnostics} from "../../../hooks/state/diagnostics";
import {useSessions} from "../../../hooks/state/sessions";
import {apiHost} from "../../../hooks/utils";
import Loader from "../../shared/atoms/Loader";

const DiagnosticsResultsTable = ({ groupId }) => {
  const { diagnostics, isLoading: isDiagnosticsLoading, isError: isDiagnosticsError } = useDiagnostics();
  const {sessions, isLoading: isSessionsLoading, isError: isSessionsError} = useSessions(groupId);

  return !isDiagnosticsLoading && !isSessionsLoading ? (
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
              <td>{session.results[diagnostic.name] ? session.results[diagnostic.name].result: (
                <>
                  <div>Тестирование ещё не пройдено</div>
                  <b><u><a href={`${apiHost}/testing_system/run_test/${diagnostic.hash}/?child_id=${session.id}`}>Пройти</a></u></b>
                </>
              )}</td>
            ))}
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  ) : ( <Loader/> );
};

export default DiagnosticsResultsTable;