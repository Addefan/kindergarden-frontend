import React, { useState } from "react";
import EditLink from "components/shared/atoms/EditLink";
import EditValue from "components/shared/atoms/EditValue";
import { SubTitle, Text, Title, StyledButton } from "./styled";

const LineInfoCard = ({ data, title, state = {}, setState = () => {}, isNotEdit, action }) => {
  const [isEditState, setIsEditState] = useState(false);

  return (
    <>
      <Title> {title} </Title>
      {!isNotEdit && <EditLink onClick={setIsEditState} />}
      {data.map(({ name, initialValue, key }) => (
        <Text>
          <SubTitle> {name}: </SubTitle>
          {initialValue ? (
            <EditValue
              action={action}
              valueKey={key}
              state={state}
              setState={setState}
              initialValue={initialValue}
              isEdit={isEditState}
            />
          ) : (
            "Нет данных"
          )}
        </Text>
      ))}
      {isEditState && <StyledButton onClick={() => setIsEditState(false)}> Сохранить </StyledButton>}
    </>
  );
};

export default LineInfoCard;
