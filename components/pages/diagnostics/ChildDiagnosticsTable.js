import React from "react";
import {Table} from "react-bootstrap";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {apiHostTestingSystem} from "../../../hooks/utils";

const ChildDiagnosticsTable = ({ childId, diagnostics }) => {
  const {sessions, isLoading: isSessionsLoading} = useSessions({ childId });


  return !isSessionsLoading ? (
    <Table striped bordered hover>
      <thead>
      <tr>
        <th>ФИО ребенка</th>
        {diagnostics.map((diagnostic) => (
          <th key={diagnostic.id}>{ diagnostic.name }</th>
        ))}
      </tr>
      </thead>
      <tbody>
      <tr>
        <td>{ sessions[0]?.full_name }</td>
        {diagnostics.map((diagnostic) => {
          if (!sessions[0]?.results?.[diagnostic.name]) {
            return (
              <td key={diagnostic.id}>
                <div>Тестирование ещё не пройдено</div>
                <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти</a></u></b>
              </td>
            );
          }
          const { score, result } = sessions[0].results[diagnostic.name];
          return (
            <td key={diagnostic.id}>{ `${score} (${result})` }</td>
          );
        })}
      </tr>
      </tbody>
    </Table>
  ) : <Loader/>
};

export default ChildDiagnosticsTable;