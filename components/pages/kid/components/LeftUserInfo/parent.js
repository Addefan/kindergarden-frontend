import React from "react";
import { TitleInfo } from "./styled";

const Parent = ({ parent }) => {
  const { first_name, last_name, patronymic, phone, role, work_company, work_position } = parent;
  const fullName = patronymic ? `${last_name} ${first_name} ${patronymic}` : `${first_name} ${last_name}`;

  return (
    <>
      <p>
        <TitleInfo> Ф.И.О. {role} (законного представителя) </TitleInfo> {fullName}
      </p>
      <p>
        <TitleInfo> Место работы </TitleInfo> {work_company}
      </p>
      <p>
        <TitleInfo> Должность </TitleInfo> {work_position}
      </p>
      <p>
        <TitleInfo> Контактный телефон: </TitleInfo> {phone}
      </p>
      <br />
    </>
  );
};

export default Parent;
