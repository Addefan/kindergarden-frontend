import styled, { css } from "styled-components";

export const StyledButton = styled.button(
  ({ theme: { colors } }) => css`
    background: ${colors.blue};
    color: ${colors.white};
    border-radius: 5px;
    border: none;
    display: block;
    margin-top: 1rem;
  `
);

export const Title = styled.span(
  ({ theme: { colors } }) => css`
    display: inline-block;
    color: ${colors.black};
    opacity: 0.5;
    font-size: 1.5rem;
    font-weight: bold;
    margin: 1rem 0.5rem 1rem 0;
  `
);

export const Text = styled.div`
  font-size: 1.1rem;
`;

export const SubTitle = styled.span`
  display: inline-block;
  margin-right: 1rem;
  font-size: 1.1rem;
  font-weight: bold;
`;
