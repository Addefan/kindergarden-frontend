import React from "react";
import { Link } from "../../../routes";
import { VBMAPP } from "../../../config/routes";
import { apiHostTestingSystem } from "../../../hooks/utils";

const PassTestLink = ({ isVbmapp, diagnosticHash, childId, tdAttrs = {} }) => (
  <td {...tdAttrs}>
    <div>Тестирование ещё не пройдено</div>
    <b>
      <u>
        {isVbmapp ? (
          <Link route={VBMAPP.name} passHref params={{ id: childId }}>
            Пройти
          </Link>
        ) : (
          <a href={`${apiHostTestingSystem}/run_test/${diagnosticHash}/?child_id=${childId}`}>Пройти</a>
        )}
      </u>
    </b>
  </td>
);

export default PassTestLink;
