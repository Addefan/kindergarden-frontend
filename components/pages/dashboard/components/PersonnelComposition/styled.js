import styled, { css } from "styled-components";

export const ItemWrapper = styled.div(
  ({ theme: { colors }, isLink }) => css`
    border: 2px solid ${colors.darkBlue};
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem;
    border-radius: 0.5rem;
    cursor: ${isLink ? "pointer" : "auto"};
  `
);

export const Count = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
`;

export const Name = styled.div`
  text-transform: uppercase;
  font-size: 0.75rem;
`;

export const PersonnelWrapper = styled.div`
  display: inline-flex;
  column-gap: 0.5rem;
`;
