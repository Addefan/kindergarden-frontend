import React from "react";
import { Card } from "react-bootstrap";
import { BudgetCardHeader, BudgetCardWrapper } from "../BudgetCard/styled";
import { CupIcon, KitchenIcon } from "./styled";

const KitchenButton = () => (
  <BudgetCardWrapper className="text-center">
    <BudgetCardHeader>Питание</BudgetCardHeader>
    <Card.Body>
      <CupIcon />
      <KitchenIcon />
    </Card.Body>
  </BudgetCardWrapper>
);

export default KitchenButton;
