import React from 'react';
import { Card, ListGroup } from 'react-bootstrap';
import { StyledCard, StyledHeader, StyledLi } from './styled';

const groupName = ['Название группы 1', 'Название группы 2', 'Название группы 3', 'Название группы 4', 'Название группы 5']

const KidsGroupList = () => (
  <StyledCard>
    <StyledHeader>Группы</StyledHeader>
    <ListGroup variant="flush">
      {groupName.map( name => (
        <StyledLi>{name}</StyledLi>
      ))}
    </ListGroup>
  </StyledCard>
)

export default KidsGroupList;