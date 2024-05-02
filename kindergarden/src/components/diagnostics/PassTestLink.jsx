import { Link } from "react-router-dom";
import { VBMAPP } from "../../../../config/routes.js";
import { apiHostTestingSystem } from "@/services/consts.js";

const PassTestLink = ({ isVbmapp, diagnosticHash, childId, tdAttrs = {} }) => (
  <td {...tdAttrs}>
    <div>Тестирование ещё не пройдено</div>
    <b>
      <u>
        {isVbmapp ? (
          <Link
            to={{
              pathname: VBMAPP.name,
              search: {
                id: childId,
              },
            }}
          >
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
