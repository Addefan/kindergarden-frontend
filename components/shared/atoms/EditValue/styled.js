import styled, { css } from "styled-components";

export const StyledInput = styled.input(
  ({ theme: { colors } }) => css`
    margin: 0.5rem 0.5rem 0 0;
    padding: 0.2rem;

    &:focus {
      border: 2px solid ${colors.blue};
    }
  `
);

export const StyledTextarea = styled.textarea(
  ({ theme: { colors } }) => css`
    resize: none;
    width: 20rem;
    height: 5rem;

    &:focus {
      border: 2px solid ${colors.blue};
    }
  `
);
