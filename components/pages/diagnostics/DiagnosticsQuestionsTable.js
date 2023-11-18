import React from "react";
import {Table} from "react-bootstrap";
import {getChildLink} from "./utils";
import {getFullName} from "../../../utils/getFullName";
import {isObjectsEqual} from "../../../utils/objects";
import PassTestLink from "./PassTestLink";

const DiagnosticsQuestionsTable = ({sessions, childrenList, conclusions, diagnosticHash = ""}) => {
  const missedChildren = [...childrenList];

  return (
    <div className="overflow-auto">
      <Table striped bordered hover>
        <thead>
        <tr>
          <th>ФИО ребёнка</th>
          {sessions?.[0]?.results && sessions?.[0]?.results.map((result, index) => {
            const childIndex = missedChildren.findIndex((child) => getFullName(child) === result.child);
            if (childIndex === -1) {
              return <></>;
            }

            const currentChild = missedChildren.splice(childIndex, 1)[0];
            return getChildLink({
              childId: currentChild.id,
              fullName: result.child,
              tdKey: index
            })
          })}

          {missedChildren.map(child => getChildLink({
            childId: child.id,
            fullName: getFullName(child),
            key: child.id
          }))}
        </tr>
        </thead>
        <tbody>
        {sessions?.map((session, index) => {
            if (!session.results.length) {
              return <></>;
            }

            return (
              <tr key={index}>
                <th>{session.question}</th>
                {session.results.map((result, result_index) => (
                  <td key={result_index}>{result.score}</td>
                ))}
                {index === 0 && missedChildren.map(child => (
                  <PassTestLink key={child.id} isVbmapp={!diagnosticHash} diagnosticHash={diagnosticHash}
                                childId={child.id} tdAttrs={{rowSpan: 999}}/>))}
              </tr>
            )
          }
        )}
        <tr>
          <th>Общий балл</th>
          {conclusions?.map((conclusion, index) => (
            <td key={index}>{`${conclusion.score} (уровень ${conclusion.level})`}</td>
          ))}
          {isObjectsEqual(missedChildren, childrenList) && missedChildren.map(child => <PassTestLink key={child.id}
                                                                                                     isVbmapp={!diagnosticHash}
                                                                                                     diagnosticHash={diagnosticHash}
                                                                                                     childId={child.id}/>)}
        </tr>
        </tbody>
      </Table>
    </div>
  );
};

export default DiagnosticsQuestionsTable;