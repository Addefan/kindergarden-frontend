import styled, { css } from "styled-components";

export const ItemWrapper = styled.div(
  ({ theme: { colors } }) => css`
    border: 2px solid ${colors.darkBlue};
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem;
    border-radius: 0.5rem;
  `
);

export const Count = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
`;

export const Name = styled.div`
  text-transform: uppercase;
  font-size: 0.9rem;
  font-weight: bold;
`;

export const PersonnelWrapper = styled.div`
  display: inline-flex;
  column-gap: 0.5rem;
`;
