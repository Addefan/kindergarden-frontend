import React from 'react';
import { Card } from 'react-bootstrap';
import { BudgetCardWrapper, BudgetCardHeader, BudgetCardTitle } from '../BudgetCard/styled';
import { Body } from './styled';


const Appeal = ({ title, subtitleRight, subtitleLeft, countRight, countLeft}) => (
  <BudgetCardWrapper className="text-center">
    <BudgetCardHeader>{ title }</BudgetCardHeader>
    <Body>
      <BudgetCardTitle>{countRight}</BudgetCardTitle>
      <Card.Text>
        {subtitleRight}
      </Card.Text>
    </Body>
    <Body>
      <BudgetCardTitle>{countLeft}</BudgetCardTitle>
      <Card.Text>
        {subtitleLeft}
      </Card.Text>
    </Body>
  </BudgetCardWrapper>
)

export default Appeal;