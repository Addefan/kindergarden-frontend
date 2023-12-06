import styled, { css } from "styled-components";

export const DiagnosticBlock = styled.div(
  ({ theme: { colors } }) => css`
    border-radius: 7px;
    border: 2px solid ${colors.darkBlue};
    color: ${colors.darkBlue};
    padding: 0.5rem 1rem;
    margin: 10px 0;
  `
);