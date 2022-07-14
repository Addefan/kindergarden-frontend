import React from 'react';
import { StyledCard, StyledHeader, StyledLi, StyledListGroup } from './styled';

const KidsGroupList = ({ groups }) => (
  <StyledCard>
    <StyledHeader>Группы</StyledHeader>
    <StyledListGroup variant="flush">
      {groups?.map( ({ name }) => (
        <StyledLi key={name}>{name}</StyledLi>
      ))}
    </StyledListGroup>
  </StyledCard>
)

export default KidsGroupList;
