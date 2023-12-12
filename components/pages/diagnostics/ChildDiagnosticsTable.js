import React from "react";
import { Table } from "react-bootstrap";
import { useVbmappAndMainDiagnosticsSessions } from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import { getFullName } from "../../../utils/getFullName";
import PassTestLink from "./PassTestLink";
import ChildLink from "./ChildLink";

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
