import styled, { css } from "styled-components";

export const Text = styled.div`
  font-size: 1.1rem;
`;

export const MainText = styled.div(
  ({ theme: { colors } }) => css`
    font-size: 1.1rem;
    color: ${colors.darkBlue};
  `
);

export const SubTitle = styled.span`
  margin-right: 1rem;
  font-size: 1.1rem;
  font-weight: bold;
`;

export const EditButton = styled.button(
  ({ theme: { colors } }) => css`
    right: 12rem;
    top: 7.5rem;
    margin-right: 2rem;
    background: transparent;
    border: 2px solid ${colors.darkBlue};
    color: ${colors.darkBlue};
    border-radius: 4px;
    padding: 0.5rem 1rem;
    width: 15rem;
    text-align: center;
  `
);

export const DeleteButton = styled.button(
  ({ theme: { colors } }) => css`
    right: 12rem;
    top: 7.5rem;
    margin-right: 2rem;
    background: transparent;
    border: 2px solid ${colors.red};
    color: ${colors.red};
    border-radius: 4px;
    padding: 0.5rem 1rem;
    width: 15rem;
    text-align: center;
  `
);
