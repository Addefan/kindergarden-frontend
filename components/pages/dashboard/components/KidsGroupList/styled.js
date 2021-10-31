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
    background: ${colors.darkBlue};
    color: ${colors.white};
`)

export const StyledLi = styled(ListGroup.Item)(
  ({ theme: { colors } }) => css`
    cursor: pointer;
    
    &:hover {
      background: ${colors.lightBlue};
    }
`)