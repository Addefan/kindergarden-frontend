import { Table } from "react-bootstrap";
import { useVbmappAndMainDiagnosticsSessions } from "@/hooks/vbmapp.js";
import Loader from "@/components/UI/loader/Loader.jsx";
import { getFullName } from "@/services/getFullName.js";
import PassTestLink from "@/components/diagnostics/PassTestLink.jsx";
import ChildLink from "@/components/diagnostics/ChildLink.jsx";

const ChildDiagnosticsTable = ({ child, diagnostics: mainDiagnostics }) => {
  const [diagnostics, sessions, isLoading] = useVbmappAndMainDiagnosticsSessions({ child, mainDiagnostics });

  return isLoading ? (
    <Loader />
  ) : (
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
        <tr>
          <ChildLink childId={child.id} fullName={getFullName(child)} />
          {diagnostics.map((diagnostic) => {
            if (!sessions[0]?.results?.[diagnostic.name]) {
              return (
                <PassTestLink
                  key={diagnostic.id}
                  isVbmapp={diagnostic.name === "VB-MAPP"}
                  diagnosticHash={diagnostic.hash}
                  childId={child.id}
                />
              );
            }
            const { score, level } = sessions[0].results[diagnostic.name];
            return <td key={diagnostic.id}>{`${score} (уровень ${level})`}</td>;
          })}
        </tr>
      </tbody>
    </Table>
  );
};

export default ChildDiagnosticsTable;
