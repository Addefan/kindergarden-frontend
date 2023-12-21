import React, { useEffect, useState } from "react";
import EditLink from "components/shared/atoms/EditLink";
import EditValue from "components/shared/atoms/EditValue";
import { Title, StyledButton, FlexItem, FlexWrapper, SmallFlexItem } from "./styled";

const BlockInfoCard = ({ data, title, canEdit = true }) => {
  const [isEditState, setIsEditState] = useState(false);
  const [dataState, setDataState] = useState(data);
  useEffect(() => {
    setDataState(data);
  }, [data]);

  const addField = () => {
    setDataState([...dataState, { date: "", initialValue: "" }]);
  };

  return (
    <>
      <Title> {title} </Title>
      {canEdit && <EditLink onClick={setIsEditState} />}
      {dataState?.map(({ date, initialValue }) => (
        <FlexWrapper>
          <SmallFlexItem>
            {" "}
            <EditValue data={dataState} setDataState={setDataState} isEdit={isEditState} initialValue={date} />{" "}
          </SmallFlexItem>
          <FlexItem>
            <EditValue
              isTextArea
              data={dataState}
              setDataState={setDataState}
              isEdit={isEditState}
              initialValue={initialValue}
            />
          </FlexItem>
        </FlexWrapper>
      ))}
      {isEditState && <StyledButton onClick={() => setIsEditState(false)}> Сохранить </StyledButton>}
      {isEditState && <StyledButton onClick={addField}> Добавить поле </StyledButton>}
    </>
  );
};

export default BlockInfoCard;
