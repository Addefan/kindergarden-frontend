import React from "react";
import {useSessions} from "../../../hooks/state/sessions";
import Loader from "../../shared/atoms/Loader";
import DiagnosticsQuestionsTable from "./DiagnosticsQuestionsTable";
import {Link} from "../../../routes";
import {KID} from "../../../config/routes";
import {LinkTh} from "../groups/styled";
import {apiHostTestingSystem} from "../../../hooks/utils";

const ChildrenDiagnosticTable = ({ group, diagnostic }) => {
  const {sessions, isLoading} = useSessions({ groupId: group.id, diagnosticId: diagnostic.id });
  const hasAnyDiagnosticResult = sessions[0]?.results && !(Object.keys(sessions[0]?.results).length === 0);


  return isLoading ? <Loader /> : hasAnyDiagnosticResult ? (
    <DiagnosticsQuestionsTable sessions={sessions} childrenList={group.child_set} diagnosticHash={diagnostic.hash} />
  ) : (
    <>
      <h3 className="mb-4">Тестирование ещё не пройдено ни для одного ребёнка</h3>
      { group.child_set.map((child) => (
        <div className="mb-4">
          { `${child.last_name} ${child.first_name} ${child.patronymic}:` }
          <Link route={KID.name} params={{ id: child.id }}><LinkTh>Перейти на страницу ребёнка</LinkTh></Link>
          <b><u><a href={`${apiHostTestingSystem}/run_test/${diagnostic.hash}/?child_id=${child.id}`}>Пройти диагностику</a></u></b>
        </div>
      )) }
    </>
  );
};

export default ChildrenDiagnosticTable;