import React from 'react';
import { Link } from 'routes';
import {apiHost} from "../../../hooks/utils";
import {useSessions} from "../../../hooks/state/sessions";
import {KID} from "../../../config/routes";
import {LinkTh} from "../groups/styled";
import Loader from "../../shared/atoms/Loader";


export const DiagnosticResult = ({ childId, diagnostic, diagnosticResult: propDiagnosticResult = null, needRequest = true }) => {
  let isSessionsLoading = false;
  let diagnosticResult = propDiagnosticResult;

  if (needRequest) {
    const {sessions, isLoading} = useSessions({childId: childId, diagnosticId: diagnostic.id});
    isSessionsLoading = isLoading;
    diagnosticResult = sessions[0]?.results[diagnostic.name];
  }

  return !isSessionsLoading ? (
    <>
      {diagnosticResult ? (
              <div>
                <div>{diagnosticResult?.date && `Дата прохождения диагностики ${diagnosticResult.date.slice(0, 10)}`}</div>
                <div>{diagnosticResult?.result}</div>
              </div>
          ) : ( <div>Тестирование ещё не пройдено</div> )
      }
      <Link route={KID.name} params={{ id: childId }}><LinkTh>Перейти на страницу ребёнка</LinkTh></Link>
      <b><u><a href={`${apiHost}/testing_system/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти диагностику</a></u></b>
    </>
  ) : <Loader />
}