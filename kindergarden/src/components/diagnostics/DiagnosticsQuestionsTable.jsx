import { Table } from "react-bootstrap";
import { getFullName } from "@/services/getFullName.js";
import PassTestLink from "@/components/diagnostics/PassTestLink.jsx";
import ChildLink from "@/components/diagnostics/ChildLink.jsx";
import VbmappConclusion from "@/components/diagnostics/VbmappConclusion.jsx";
import MainDiagnosticsConclusion from "@/components/diagnostics/MainDiagnosticsConclusion.jsx";

const DiagnosticsQuestionsTable = ({ sessions, childrenList, conclusions, diagnosticHash = "" }) => {
  const missedChildren = [...childrenList];

  return (
    <div className="overflow-auto">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ФИО ребёнка</th>
            {sessions?.[0]?.results &&
              sessions?.[0]?.results.map((result, index) => {
                // TODO детей надо сравнивать по ID, а не по имени
                const childIndex = missedChildren.findIndex((child) => getFullName(child) === result.child);
                if (childIndex === -1) {
                  return <></>;
                }

                const currentChild = missedChildren.splice(childIndex, 1)[0];
                return <ChildLink key={index} childId={currentChild.id} fullName={result.child} />;
              })}

            {missedChildren.map((child) => (
              <ChildLink key={child.id} childId={child.id} fullName={getFullName(child)} />
            ))}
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
                {index === 0 &&
                  missedChildren.map((child) => (
                    <PassTestLink
                      key={child.id}
                      isVbmapp={!diagnosticHash}
                      diagnosticHash={diagnosticHash}
                      childId={child.id}
                      tdAttrs={{ rowSpan: 999 }}
                    />
                  ))}
              </tr>
            );
          })}
          {!diagnosticHash ? (
            <VbmappConclusion
              conclusions={conclusions}
              missedChildren={missedChildren}
              childrenList={childrenList}
              diagnosticHash={diagnosticHash}
            />
          ) : (
            <MainDiagnosticsConclusion
              conclusions={conclusions}
              missedChildren={missedChildren}
              childrenList={childrenList}
              diagnosticHash={diagnosticHash}
            />
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default DiagnosticsQuestionsTable;
