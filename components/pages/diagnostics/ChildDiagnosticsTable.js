import React from "react";
import {Table} from "react-bootstrap";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {apiHostTestingSystem} from "../../../hooks/utils";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";

const ChildDiagnosticsTable = ({ childId, diagnostics }) => {
  const {sessions, isLoading: isSessionsLoading} = useSessions({ childId });

  return !isSessionsLoading ? (
    <Table striped bordered hover>
      <thead>
      <tr>
        <th>ФИО ребёнка</th>
        {diagnostics.map((diagnostic) => (
          <th key={diagnostic.id}>{ diagnostic.name }</th>
        ))}
      </tr>
      </thead>
      <tbody>
      <tr>
        <td>
          <Link route={KID.name} passHref params={{id: childId}}>
            <a style={{color: 'rgb(17, 85, 144)'}}>{ sessions[0]?.full_name }</a>
          </Link>
        </td>
        {diagnostics.map((diagnostic) => {
          if (!sessions[0]?.results?.[diagnostic.name]) {
            return (
              <td key={diagnostic.id}>
                <div>Тестирование ещё не пройдено</div>
                <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти</a></u></b>
              </td>
            );
          }
          const { score, level } = sessions[0].results[diagnostic.name];
          return (
            <td key={diagnostic.id}>{ `${score} (уровень ${level})` }</td>
          );
        })}
      </tr>
      </tbody>
    </Table>
  ) : <Loader/>
};

export default ChildDiagnosticsTable;