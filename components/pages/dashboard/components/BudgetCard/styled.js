import styled, { css } from "styled-components";
import { Card } from "react-bootstrap";

export const BudgetCardWrapper = styled(Card)(
  ({ theme: { colors } }) => css`
    display: inline-block;
    border: 2px solid ${colors.darkBlue};
    font-weight: bold;
    margin: 1rem;
    background: none;
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);

    .card-header {
      border-radius: 0;
      width: 101%;
    }
  `
);

export const BudgetCardTitle = styled(Card.Title)(
  ({ theme: { colors } }) => css`
    font-weight: bold;
    font-size: 1.5rem;
    color: ${colors.darkBlue};
  `
);

export const BudgetCardHeader = styled(Card.Header)(
  ({ theme: { colors } }) => css`
    background: ${colors.darkBlue};
    color: ${colors.white};
  `
);
