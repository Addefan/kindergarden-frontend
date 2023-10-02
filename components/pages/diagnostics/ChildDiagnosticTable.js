import React from "react";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {LinkTh} from "../groups/styled";
import {apiHostTestingSystem} from "../../../hooks/utils";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";

const ChildDiagnosticTable = ({ childId, diagnostic }) => {
  const {sessions, isLoading} = useSessions({ childId, diagnosticId: diagnostic.id });
  const hasDiagnosticResult = sessions[0]?.results && !(Object.keys(sessions[0]?.results).length === 0);

  return isLoading ? <Loader /> : hasDiagnosticResult ? (
    <DiagnosticsQuestionsTable sessions={sessions} />
  ) : (
    <>
      <div>Тестирование ещё не пройдено</div>
      <Link route={KID.name} params={{ id: childId }}><LinkTh>Перейти на страницу ребёнка</LinkTh></Link>
      <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${childId}`}>Пройти диагностику</a></u></b>
    </>
  );
};

export default ChildDiagnosticTable;