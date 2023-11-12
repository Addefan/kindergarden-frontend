import React from "react";
import {Table} from "react-bootstrap";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {getPassTestLink} from "./utils";

const DiagnosticsQuestionsTable = ({ sessions, childrenList, conclusions, diagnosticHash = "" }) => {
  const missedChildren = [...childrenList];

  return (
    <div className="overflow-auto">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ФИО ребёнка</th>
            {sessions?.[0]?.results && sessions?.[0]?.results.map((result, index) => {
              const childIndex = missedChildren.findIndex((child) => `${child.last_name} ${child.first_name} ${child.patronymic || "" }`.trim() === result.child.trim());
              if (childIndex !== -1) {
                const currentChild = missedChildren.splice(childIndex, 1)[0];

                return (
                  <td key={index}>
                    <Link route={KID.name} passHref params={{id: currentChild.id}}>
                      <a style={{color: 'rgb(17, 85, 144)'}}>
                        { `${currentChild.last_name} ${currentChild.first_name} ${currentChild.patronymic || "" }` }
                      </a>
                    </Link>
                  </td>
                )
              }
              return (<></>);
            })}
            {missedChildren.map(child => (
              <td key={child.id}>
                <Link route={KID.name} passHref params={{id: child.id}}>
                  <a style={{color: 'rgb(17, 85, 144)'}}>
                    { `${child.last_name} ${child.first_name} ${child.patronymic || "" }` }
                  </a>
                </Link>
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
        {sessions?.map((session, index) => {
          if (!session.results.length) {
            return;
          }
          return (
            <tr key={index}>
              <th>{session.question}</th>
              {session.results.map((result, result_index) => (
                <td key={result_index}>{result.score}</td>
              ))}
              {index === 0 && missedChildren.map(child => {
                return getPassTestLink({
                  isVbmapp: !diagnosticHash,
                  diagnosticHash,
                  childId: child.id,
                  tdKey: child.id,
                  tdAttrs: {rowSpan: 999}
                })
              })}
            </tr>
          )}
        )}
        <tr>
          <th>Общий балл</th>
          {conclusions?.map((conclusion) => (
            <td>{ `${conclusion.score} (уровень ${conclusion.level})` }</td>
          ))}
          {JSON.stringify(missedChildren) === JSON.stringify(childrenList) && missedChildren.map(child => {
            return getPassTestLink({
              isVbmapp: !diagnosticHash,
              diagnosticHash,
              childId: child.id,
              tdKey: child.id,
            })
          })}
        </tr>
        </tbody>
      </Table>
    </div>
  );
};

export default DiagnosticsQuestionsTable;