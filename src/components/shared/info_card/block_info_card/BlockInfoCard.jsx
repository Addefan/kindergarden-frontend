import { useEffect, useState } from "react";
import EditLink from "@/components/shared/edit_link/EditLink.jsx";
import EditValue from "@/components/shared/edit_value/EditValue.jsx";
import {
  FlexItem,
  FlexWrapper,
  SmallFlexItem,
  StyledButton,
  Title,
} from "@/components/shared/info_card/block_info_card/styled.js";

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
      {dataState?.map(({ date, initialValue }, index) => (
        <FlexWrapper key={index}>
          <SmallFlexItem>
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
