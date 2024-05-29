import styled, { css } from "styled-components";

export const Button = styled.div(
  ({ theme: { colors } }) => css`
    color: ${colors.white};
    border-color: ${colors.darkBlue};
    background: ${colors.darkBlue};
    margin-top: 1rem;

    &:hover {
      color: ${colors.white};
      border-color: ${colors.darkBlue};
    }
  `
);
