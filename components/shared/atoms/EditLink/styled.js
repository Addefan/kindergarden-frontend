import styled, { css } from "styled-components";

export const StyledEditLink = styled.span(
  ({ theme: { colors } }) => css`
    color: ${colors.blue};
    cursor: pointer;
    font-size: 0.9rem;
  `
);
