import React from "react";
import moment from "moment";
import { Title, TitleInfo } from "./styled";

const Application = ({ application }) => {
  const { status, start_study_at, is_adapted_study, is_special_environ } = application;
  const statusName = status === "on_approval" ? "На рассмотрении" : status === "approved" ? "Одобрено" : "Отклонена";
  const dateString = moment(start_study_at).format("DD.MM.YYYY");

  return (
    <>
      <Title> Заявление на поступление: </Title>
      <p>
        <TitleInfo> Статус: </TitleInfo> {statusName}
      </p>
      <p>
        <TitleInfo> Дата подачи: </TitleInfo> 04.01.2022г.
      </p>
      <p>
        <TitleInfo> Необходимо обучение по адаптированной образовательной программе: </TitleInfo>
        {is_adapted_study ? "Да" : "Нет"}
      </p>
      <p>
        <TitleInfo> Необходимы специальные условия для организации обучения и воспитания: </TitleInfo>
        {is_special_environ ? "Да" : "Нет"}
      </p>
      <p>
        <TitleInfo> Желаемая дата приема на обучение: </TitleInfo> {dateString}
      </p>
    </>
  );
};

export default Application;
