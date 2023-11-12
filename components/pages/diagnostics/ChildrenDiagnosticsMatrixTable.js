import React, {useEffect, useState} from 'react';
import {Table} from "react-bootstrap";
import {useSessions, useVbmappSessions} from "../../../hooks/state/sessions";
import {apiHostTestingSystem} from "../../../hooks/utils";
import Loader from "../../shared/atoms/Loader";
import {KID, VBMAPP} from "../../../config/routes";
import {Link} from "../../../routes";

const ChildrenDiagnosticsMatrixTable = ({ groupId, diagnostics: mainDiagnostics }) => {
  const diagnostics = [{id: 0, name: "VBMAPP"}, ...mainDiagnostics];
  const { sessions: diagnosticsSessions, isLoading: isSessionsLoading } = useSessions({groupId});
  const { data: vbmappSessions, isLoading: isVbmappSessionsLoading } = useVbmappSessions({groupId});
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

  return (!isSessionsLoading && !isVbmappSessionsLoading) ? (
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
                if (diagnostic.name === "VBMAPP") {
                  return (
                    <td key={diagnostic.id}>
                      <div>Тестирование ещё не пройдено</div>
                      <b><u><Link route={VBMAPP.name} passHref params={{ id: session.id }}>Пройти</Link></u></b>
                    </td>
                  )
                }

                return (
                  <td key={diagnostic.id}>
                    <div>Тестирование ещё не пройдено</div>
                    <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${session.id}`}>Пройти</a></u></b>
                  </td>
                )
              }
              const { score, level } = session.results[diagnostic.name];
              return (
              <td key={diagnostic.id}>{ `${score} (уровень ${level})` }</td>
            )
            })}
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
  ) : ( <Loader/> );
};

export default ChildrenDiagnosticsMatrixTable;