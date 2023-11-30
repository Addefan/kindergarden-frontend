import styled, { css } from "styled-components";

export const InfoWrapper = styled.div(
  ({ theme: { colors } }) => css`
    width: 12rem;
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
    background: ${colors.white};
    padding: 1rem;
    border-radius: 0.6rem;
    text-align: center;
    margin-bottom: 1rem;
  `
);

export const InfoTitle = styled.div`
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
