import React from 'react';
import { StyledCard, StyledHeader, StyledLi, StyledListGroup } from './styled';

const groupName = ['Группа Лучики', 'Группа Росинки', 'Группа Калейдоскоп', 'Группа Кристалики', 'Группа Звёздочки']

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