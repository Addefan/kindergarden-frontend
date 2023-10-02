import React from 'react';
import {useSessions} from "../../../hooks/state/sessions";
import {apiHost} from "../../../hooks/utils";
import Loader from "../../shared/atoms/Loader";

const ChildrenDiagnosticsMatrixTable = ({ groupId, diagnostics }) => {
  const { sessions, isLoading: isSessionsLoading } = useSessions({groupId});

  return !isSessionsLoading ? (
    <div className="overflow-auto">
      <table className="table table-light table-bordered">
        <thead>
          <tr>
            <th aria-label="Diagnostics\Children" />
            {diagnostics.map((diagnostic) => (
              <th key={diagnostic.id}>{diagnostic.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
        {sessions.map((session) => (
          <tr key={session.id}>
            <th>{session.full_name}</th>
            {diagnostics.map((diagnostic) => (
              <td key={diagnostic.id}>{session.results[diagnostic.name] ? session.results[diagnostic.name].result: (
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

export default ChildrenDiagnosticsMatrixTable;