import React from "react";
import {Link} from "../../../routes";
import {VBMAPP} from "../../../config/routes";
import {apiHostTestingSystem} from "../../../hooks/utils";

export const getPassTestLink = ({diagnostic, childId}) => {
  if (diagnostic.name === "VBMAPP") {
    return (
      <td key={diagnostic.id}>
        <div>Тестирование ещё не пройдено</div>
        <b><u><Link route={VBMAPP.name} passHref params={{id: childId}}>Пройти</Link></u></b>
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