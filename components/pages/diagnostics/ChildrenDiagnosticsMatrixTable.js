import React from 'react';
import {useSessions} from "../../../hooks/state/sessions";
import {apiHostTestingSystem} from "../../../hooks/utils";
import Loader from "../../shared/atoms/Loader";
import {KID} from "../../../config/routes";
import {Link} from "../../../routes";
import {Table} from "react-bootstrap";

const ChildrenDiagnosticsMatrixTable = ({ groupId, diagnostics }) => {
  const { sessions, isLoading: isSessionsLoading } = useSessions({groupId});

  return !isSessionsLoading ? (
    <div className="overflow-auto">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ФИО ребёнка</th>
            {diagnostics.map((diagnostic) => (
              <th key={diagnostic.id}>{diagnostic.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
        {sessions.map((session) => (
          <tr key={session.id}>
            <td>
              <Link route={KID.name} passHref params={{id: session.id}}>
                <a style={{color: 'rgb(17, 85, 144)'}}>{session.full_name}</a>
              </Link>
            </td>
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
              const { score, level } = session.results[diagnostic.name];
              return (
              <td key={diagnostic.id}>{ `${score} (уровень ${level})` }</td>
            )
            })}
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
  ) : ( <Loader/> );
};

export default ChildrenDiagnosticsMatrixTable;