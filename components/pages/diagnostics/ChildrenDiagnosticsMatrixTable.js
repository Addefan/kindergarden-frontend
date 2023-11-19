import React from "react";
import {Table} from "react-bootstrap";
import {useVbmappAndMainDiagnosticsSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {KID} from "../../../config/routes";
import {Link} from "../../../routes";
import {getPassTestLink} from "./utils";

const ChildrenDiagnosticsMatrixTable = ({groupId, diagnostics: mainDiagnostics}) => {
  const [diagnostics, sessions, isLoading] = useVbmappAndMainDiagnosticsSessions({groupId, mainDiagnostics});

  return (!isLoading) ? (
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
        {sessions.map((session) => (
          <tr key={session.id}>
            <td>
              <Link route={KID.name} passHref params={{id: session.id}}>
                <a style={{color: 'rgb(17, 85, 144)'}}>{session.full_name}</a>
              </Link>
            </td>
            {diagnostics.map((diagnostic) => {
              if (!session.results?.[diagnostic.name]) {
                return getPassTestLink({
                  isVbmapp: diagnostic.name === "VB-MAPP",
                  diagnosticHash: diagnostic.hash,
                  childId: session.id,
                  tdKey: diagnostic.id});
              }
              const {score, level} = session.results[diagnostic.name];
              return (
                <td key={diagnostic.id}>{`${score} (уровень ${level})`}</td>
              )
            })}
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
  ) : (<Loader/>);
};

export default ChildrenDiagnosticsMatrixTable;