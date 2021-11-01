import React from 'react';
import { StyledCard, StyledHeader, StyledLi, StyledListGroup } from './styled';

const groupName = ['Название группы 1', 'Название группы 2', 'Название группы 3', 'Название группы 4', 'Название группы 5']

const KidsGroupList = () => (
  <StyledCard>
    <StyledHeader>Группы</StyledHeader>
    <StyledListGroup variant="flush">
      {groupName.map( name => (
        <StyledLi>{name}</StyledLi>
      ))}
    </StyledListGroup>
  </StyledCard>
)

export default KidsGroupList;