import { Table } from "react-bootstrap";
import { useVbmappAndMainDiagnosticsSessions } from "@/hooks/vbmapp.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import PassTestLink from "@/components/diagnostics/PassTestLink.jsx";
import ChildLink from "@/components/diagnostics/ChildLink.jsx";

const ChildrenDiagnosticsMatrixTable = ({ group, diagnostics: mainDiagnostics }) => {
  const missedChildren = [...group.child_set];
  const [diagnostics, sessions, isLoading] = useVbmappAndMainDiagnosticsSessions({ group, mainDiagnostics });

  return isLoading ? (
    <Loader />
  ) : (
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
          {sessions.map((session) => {
            const childIndex = missedChildren.findIndex((child) => getFullName(child) === session.full_name);
            if (childIndex === -1) {
              return <></>;
            }

            missedChildren.splice(childIndex, 1);
            return (
              <tr key={session.id}>
                <ChildLink childId={session.id} fullName={session.full_name} />
                {diagnostics.map((diagnostic) => {
                  if (!session.results?.[diagnostic.name]) {
                    return (
                      <PassTestLink
                        key={`${diagnostic.id}${session.id}`}
                        isVbmapp={diagnostic.name === "VB-MAPP"}
                        diagnosticHash={diagnostic.hash}
                        childId={session.id}
                      />
                    );
                  }

                  const { score, level } = session.results[diagnostic.name];
                  return <td key={diagnostic.id}>{`${score} (уровень ${level})`}</td>;
                })}
              </tr>
            );
          })}

          {missedChildren.map((child) => (
            <tr key={child.id}>
              <ChildLink childId={child.id} fullName={getFullName(child)} />
              {diagnostics.map((diagnostic) => (
                <PassTestLink
                  key={`${diagnostic.id}${child.id}`}
                  isVbmapp={diagnostic.name === "VB-MAPP"}
                  diagnosticHash={diagnostic.hash}
                  childId={child.id}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ChildrenDiagnosticsMatrixTable;
