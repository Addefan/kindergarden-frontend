import React from 'react';
import { Card } from 'react-bootstrap';
import { BudgetCardWrapper, BudgetCardTitle, BudgetCardHeader } from './styled';

const BudgetCard = ({ title, sum }) => (
  <BudgetCardWrapper className="text-center">
    <BudgetCardHeader>{ title }</BudgetCardHeader>
    <Card.Body>
      <BudgetCardTitle>{sum}</BudgetCardTitle>
      <Card.Text>
        поступило
      </Card.Text>
    </Card.Body>
  </BudgetCardWrapper>
)

export default BudgetCard;