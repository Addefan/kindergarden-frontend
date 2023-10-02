import React from "react";
import {Table} from "react-bootstrap";

const DiagnosticsQuestionsTable = ({ sessions }) => {
  return (
    <div className="overflow-auto">
      <Table striped bordered hover>
        <thead>
        <tr>
          <th>ФИО ребёнка</th>
          {sessions?.[0]?.results && Object.keys(sessions?.[0]?.results).map((question) => (
            <th>{ question }</th>
          ))}
          <th>Общий балл</th>
        </tr>
        </thead>
        <tbody>
        { sessions.map((session) => (
          <tr>
            <td>{ session.full_name }</td>
            { Object.keys(session.results).map((question) => (
              <td>{ session.results[question] }</td>
            ))}
            <td>{ `${session.score} (${session.result})` }</td>
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
  );
};

export default DiagnosticsQuestionsTable;