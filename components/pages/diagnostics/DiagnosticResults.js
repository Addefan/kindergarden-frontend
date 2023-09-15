import React from 'react';
import { Link } from 'routes';
import {apiHost} from "../../../hooks/utils";
import {useSessions} from "../../../hooks/state/sessions";
import {KID} from "../../../config/routes";
import {LinkTh} from "../groups/styled";


export const DiagnosticResult = ({ childId, diagnostic }) => {
  const {sessions, isLoading: isSessionsLoading, isError: isSessionsError} = useSessions({childId: childId, diagnosticId: diagnostic.id});
  const diagnosticResult = sessions[0]?.results;

  return (
    <>
      {diagnosticResult ? (
              <div>
                <div>{diagnosticResult[diagnostic.name]?.date && `Дата прохождения диагностики ${diagnosticResult[diagnostic.name].date.slice(0, 10)}`}</div>
                <div>{diagnosticResult[diagnostic.name]?.result}</div>
              </div>
          ) : ( <div>Тестирование ещё не пройдено</div> )
      }
      <Link route={KID.name} params={{ id: childId }}><LinkTh>Перейти на страницу ребёнка</LinkTh></Link>
      <b><u><a href={`${apiHost}/testing_system/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти диагностику</a></u></b>
    </>
  )
}