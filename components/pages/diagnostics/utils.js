import React from "react";
import {Link} from "../../../routes";
import {KID, VBMAPP} from "../../../config/routes";
import {apiHostTestingSystem} from "../../../hooks/utils";

export const getPassTestLink = ({isVbmapp, diagnosticHash, childId, tdKey, tdAttrs = {}}) => {
  if (isVbmapp) {
    return (
      <td key={tdKey} {...tdAttrs}>
        <div>Тестирование ещё не пройдено</div>
        <b><u><Link route={VBMAPP.name} passHref params={{id: childId}}>Пройти</Link></u></b>
      </td>
    )
  }

  return (
    <td key={tdKey} {...tdAttrs}>
      <div>Тестирование ещё не пройдено</div>
      <b><u><a
        href={`${apiHostTestingSystem}/run_test/${diagnosticHash}/?child_id=${childId}`}>Пройти</a></u></b>
    </td>
  );
}

export const getChildLink = ({childId, fullName, tdKey = ""}) => (
  <td key={tdKey}>
    <Link route={KID.name} passHref params={{id: childId}}>
      <a style={{color: 'rgb(17, 85, 144)'}}>{fullName}</a>
    </Link>
  </td>
)

export const milestoneTranslatedMap = {
  mand: "Манд",
  tact: "Такт",
  behavior: "Поведение слушателя",
  visual_perception: "Визуальное восприятие",
  game: "Игра",
  social_skills: "Социальные навыки",
  imitation: "Имитация",
  echo: "Эхо",
  spontaneous_vocal_behavior: "Спонтанное вокальное поведение",
  in_group_behavior: "Поведение в группе",
  fhk_difference: "Различение по ФХК",
  intra_verbal_skills: "Интра-вербальные навыки",
  linguistic: "Лингвистика",
  reading: "Чтение",
  writing: "Письмо",
  math: "Математика",
}

export const specialDiagnosticsChoices = ["all", "vbmapp"];