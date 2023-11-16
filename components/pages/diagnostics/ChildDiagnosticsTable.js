import React from "react";
import {Table} from "react-bootstrap";
import {useVbmappAndMainDiagnosticsSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {getPassTestLink} from "./utils";
import {getFullName} from "../../../utils/getFullName";

const ChildDiagnosticsTable = ({child, diagnostics: mainDiagnostics}) => {
  const [diagnostics, sessions, isLoading] = useVbmappAndMainDiagnosticsSessions({child, mainDiagnostics});

  return (!isLoading) ? (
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
        <td>
          <Link route={KID.name} passHref params={{id: child.id}}>
            <a style={{color: 'rgb(17, 85, 144)'}}>{getFullName(child)}</a>
          </Link>
        </td>
        {diagnostics.map((diagnostic) => {
          if (!sessions[0]?.results?.[diagnostic.name]) {
            return getPassTestLink({
              isVbmapp: diagnostic.name === "VBMAPP",
              diagnosticHash: diagnostic.hash,
              childId: child.id,
              tdKey: diagnostic.id});
          }
          const {score, level} = sessions[0].results[diagnostic.name];
          return (
            <td key={diagnostic.id}>{`${score} (уровень ${level})`}</td>
          );
        })}
      </tr>
      </tbody>
    </Table>
  ) : <Loader/>
};

export default ChildDiagnosticsTable;