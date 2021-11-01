import styled, { css } from 'styled-components';
import { Card, ListGroup } from 'react-bootstrap';

export const StyledCard = styled(Card)(
  ({ theme: { colors } }) => css`
    width: 16rem;
    margin-top: 1rem; 
    
    &.card-header {
      background: ${colors.darkBlue};
    }
`)

export const StyledHeader = styled(Card.Header)(
  ({ theme: { colors } }) => css`
    color: ${colors.darkBlue};
    font-size: 1.5rem;
    font-weight: bold;
`)

export const StyledLi = styled(ListGroup.Item)(
  ({ theme: { colors } }) => css`
    cursor: pointer;
    color: ${colors.darkBlue};
    margin-top: 0.1rem;
    font-size: 1.1rem;
    
    &:hover {
      background: ${colors.lightBlue};
    }
`);

export const StyledListGroup = styled(ListGroup)(
  ({ theme: { colors } }) => css`
   background: ${colors.darkBlue};
`)