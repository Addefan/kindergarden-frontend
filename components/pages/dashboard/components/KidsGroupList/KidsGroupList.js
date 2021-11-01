import React from 'react';
import { StyledCard, StyledHeader, StyledLi, StyledListGroup } from './styled';

const groupName = ['Группа 1 (5 лет)', 'Группа 2 (6 лет)', 'Группа 3 (4 года)', 'Группа 4 (3 года)', 'Группа 3 (1-2 года)']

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