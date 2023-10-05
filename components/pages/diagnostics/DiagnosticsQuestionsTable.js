import React from "react";
import {Table} from "react-bootstrap";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";

const DiagnosticsQuestionsTable = ({ sessions, childrenList = [], diagnosticHash = "" }) => {
  const missedChildren = [...childrenList];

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
        {sessions.map((session) => {
          const childIndex = missedChildren.find((child) => `${child.first_name} ${child.last_name}` === session.full_name);
          missedChildren.splice(childIndex, 1);

          return (
            <tr>
              <td>
                <Link route={KID.name} passHref params={{id: session.id}}>
                  <a style={{color: 'rgb(17, 85, 144)'}}>{session.full_name}</a>
                </Link>
              </td>
              {Object.keys(session.results).map((question) => (
                <td>{session.results[question]}</td>
              ))}
              <td>{`${session.score} (${session.result})`}</td>
            </tr>
          )
        })}
        </tbody>
      </Table>
    </div>
  );
};

export default DiagnosticsQuestionsTable;