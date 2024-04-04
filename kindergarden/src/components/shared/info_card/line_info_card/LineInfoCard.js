import { useState } from "react";
import EditLink from "@/components/shared/edit_link/EditLink.jsx";
import EditValue from "@/components/shared/edit_value/EditValue.jsx";
import { SubTitle, Text, Title, StyledButton } from "@/components/shared/info_card/line_info_card/styled.js";

const LineInfoCard = ({ data, title, state = {}, setState = () => {}, isNotEdit, action }) => {
  const [isEditState, setIsEditState] = useState(false);

  return (
    <>
      <Title> {title} </Title>
      {!isNotEdit && <EditLink onClick={setIsEditState} />}
      {data.map(({ name, initialValue, key }) => (
        <Text key={key}>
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
