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

export const milestoneTranslatedMap = {
  mand: "Манд",
  visual_perception: "Визуальное восприятие",
  imitation: "Имитация",
  spontaneous_vocal_behavior: "Спонтанное вокальное поведение",
  game: "Игра",
  linguistic: "Лингвистика",
  social_skills: "Социальные навыки",
  behavior: "Поведение слушателя",
  math: "Математика",
  in_group_behavior: "Поведение в группе",
  tact: "Такт",
  intra_verbal_skills: "Интра-вербальные навыки",
  fhk_difference: "Различение по ФХК",
  echo: "Эхо",
  reading: "Чтение",
  writing: "Письмо",
}