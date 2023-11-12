import React, {useEffect, useState} from "react";
import {Table} from "react-bootstrap";
import {useSessions, useVbmappSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {apiHostTestingSystem} from "../../../hooks/utils";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";

const ChildDiagnosticsTable = ({childId, diagnostics: mainDiagnostics}) => {
  const diagnostics = [{id: 0, name: "VBMAPP"}, ...mainDiagnostics];
  const {sessions: diagnosticsSessions, isLoading: isSessionsLoading} = useSessions({childId});
  const {data: vbmappSessions, isLoading: isVbmappSessionsLoading} = useVbmappSessions({childId});
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    if (isSessionsLoading || isVbmappSessionsLoading) {
      return;
    }

    const sessions = diagnosticsSessions.map((session) => {
      const vbmappSession = vbmappSessions.find((vbmappSession) => vbmappSession.full_name === session.full_name);
      return {
        ...session, results: {
          "VBMAPP": {...vbmappSession.results}, ...session.results
        }
      }
    });
    setSessions(sessions);
  }, [isSessionsLoading, isVbmappSessionsLoading])

  return (!isVbmappSessionsLoading && !isSessionsLoading) ? (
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
          <Link route={KID.name} passHref params={{id: childId}}>
            <a style={{color: 'rgb(17, 85, 144)'}}>{sessions[0]?.full_name}</a>
          </Link>
        </td>
        {diagnostics.map((diagnostic) => {
          if (!sessions[0]?.results?.[diagnostic.name]) {
            if (diagnostic.name === "VBMAPP") {
              return (
                <td key={diagnostic.id}>
                  <div>Тестирование ещё не пройдено</div>
                  <b><u><Link route={VBMAPP.name} passHref params={{ id: childId }}>Пройти</Link></u></b>
                </td>
              )
            }

            return (
              <td key={diagnostic.id}>
                <div>Тестирование ещё не пройдено</div>
                <b><u><a
                  href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти</a></u></b>
              </td>
            );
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