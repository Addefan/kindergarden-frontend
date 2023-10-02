import React from "react";
import {Table} from "react-bootstrap";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {LinkTh} from "../groups/styled";
import {apiHostTestingSystem} from "../../../hooks/utils";

const DiagnosticsQuestionsTable = ({ sessions, childrenList = [], diagnosticHash = "" }) => {
  const missedChildren = [...childrenList];

  return (
    <>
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
                <td>{session.full_name}</td>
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
      { missedChildren.length > 0 && <h3 className="my-4">Тестирование ещё не пройдено для следующих детей</h3> }
      { missedChildren.map((child) => (
        <div className="mb-4">
          { `${child.last_name} ${child.first_name} ${child.patronymic}:` }
          <Link route={KID.name} params={{ id: child.id }}><LinkTh>Перейти на страницу ребёнка</LinkTh></Link>
          <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnosticHash}/?child_id=${child.id}`}>Пройти диагностику</a></u></b>
        </div>
      )) }
    </>
  );
};

export default DiagnosticsQuestionsTable;