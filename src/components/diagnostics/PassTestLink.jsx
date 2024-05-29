import { generatePath, Link } from "react-router-dom";
import { VBMAPP } from "@/router/index.jsx";
import { apiHostTestingSystem } from "@/services/consts.js";

const PassTestLink = ({ isVbmapp, diagnosticHash, childId, tdAttrs = {} }) => (
  <td {...tdAttrs}>
    <div>Тестирование ещё не пройдено</div>
    <b>
      <u>
        {isVbmapp ? (
          <Link
            to={{
              pathname: generatePath(VBMAPP.path, { id: childId }),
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
