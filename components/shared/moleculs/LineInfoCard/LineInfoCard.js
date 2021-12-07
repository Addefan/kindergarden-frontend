import React, { useState } from 'react';
import EditLink from 'components/shared/atoms/EditLink';
import EditValue from 'components/shared/atoms/EditValue';
import { SubTitle, Text, Title, StyledButton } from './styled';

const LineInfoCard = ({ data, title }) => {
  const [isEditState, setIsEditState] = useState(false);

  return (
    <>
      <Title> {title} </Title>
      <EditLink onClick={setIsEditState} />
      {
        data.map(({ name, initialValue }) => (
            <Text><SubTitle> {name}: </SubTitle> <EditValue initialValue={initialValue} isEdit={isEditState} /> </Text>
        ))
      }
      {isEditState && <StyledButton onClick={() => setIsEditState(false)}> Сохранить </StyledButton>}
    </>
  );
};

export default LineInfoCard;