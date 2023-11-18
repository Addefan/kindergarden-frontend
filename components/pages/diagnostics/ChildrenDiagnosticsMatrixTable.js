import React from "react";
import {Table} from "react-bootstrap";
import {useVbmappAndMainDiagnosticsSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {KID} from "../../../config/routes";
import {Link} from "../../../routes";
import {getPassTestLink} from "./utils";
import {getFullName} from "../../../utils/getFullName";

const ChildrenDiagnosticsMatrixTable = ({group, diagnostics: mainDiagnostics}) => {
  const missedChildren = [...group.child_set];
  const [diagnostics, sessions, isLoading] = useVbmappAndMainDiagnosticsSessions({group, mainDiagnostics});

  return isLoading ?
    <Loader/> :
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

          missedChildren.splice(childIndex, 1)
          return (
            <tr key={session.id}>
              <td>
                <Link route={KID.name} passHref params={{id: session.id}}>
                  <a style={{color: 'rgb(17, 85, 144)'}}>{session.full_name}</a>
                </Link>
              </td>
              {diagnostics.map((diagnostic) => {
                if (!session.results?.[diagnostic.name]) {
                  return getPassTestLink({
                    isVbmapp: diagnostic.name === "VBMAPP",
                    diagnosticHash: diagnostic.hash,
                    childId: session.id,
                    tdKey: diagnostic.id
                  });
                }
                const {score, level} = session.results[diagnostic.name];
                return (
                  <td key={diagnostic.id}>{`${score} (уровень ${level})`}</td>
                )
              })}
            </tr>
          )
        })}

        {missedChildren.map(child => (
          <tr key={child.id}>
            <td>
              <Link route={KID.name} passHref params={{id: child.id}}>
                <a style={{color: 'rgb(17, 85, 144)'}}>{getFullName(child)}</a>
              </Link>
            </td>
            {diagnostics.map((diagnostic) => {
              return getPassTestLink({
                isVbmapp: diagnostic.name === "VBMAPP",
                diagnosticHash: diagnostic.hash,
                childId: child.id,
                tdKey: diagnostic.id
              });
            })}
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
};

export default ChildrenDiagnosticsMatrixTable;