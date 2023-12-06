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
export const ButtonDay = styled.button(
  ({ theme: { colors } }) => css`
    padding: 5px 15px;
    font-size: 14px;
    cursor: pointer;
    border-radius: 5px;
    background: rgba(138, 136, 136, 0.15);
    height: 55px;
    width: 50px;
    color: black;
    border: 1px solid white;
  `
);
export const ButtonDayActive = styled.button(
  ({ theme: { colors } }) => css`
    padding: 5px 15px;
    font-size: 14px;
    cursor: pointer;
    border-radius: 5px;
    height: 55px;
    width: 50px;
    color: black;
    border: 1px solid white;
    background: rgba(138, 136, 136, 0.52);

  `
);