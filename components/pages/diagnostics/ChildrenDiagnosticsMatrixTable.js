import React from 'react';
import {useSessions} from "../../../hooks/state/sessions";
import {apiHostTestingSystem} from "../../../hooks/utils";
import Loader from "../../shared/atoms/Loader";
import {KID} from "../../../config/routes";
import {Link} from "../../../routes";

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
            <th>
              <Link route={KID.name} passHref params={{id: session.id}}>
                <a style={{color: 'rgb(17, 85, 144)'}}>{session.full_name}</a>
              </Link>
            </th>
            {diagnostics.map((diagnostic) => {
              if (!session.results?.[diagnostic.name]) {
                return (
                  <td key={diagnostic.id}>
                    <>
                      <div>Тестирование ещё не пройдено</div>
                      <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${session.id}`}>Пройти</a></u></b>
                    </>
                  </td>
                )
              }
              const { score, result } = session.results[diagnostic.name];
              return (
              <td key={diagnostic.id}>{ `${score} (${result})` }</td>
            )
            })}
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  ) : ( <Loader/> );
};

export default ChildrenDiagnosticsMatrixTable;