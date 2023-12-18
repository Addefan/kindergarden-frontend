import styled, { css } from "styled-components";

export const Group = styled.div(
  ({ theme: { colors } }) => css`
    border-radius: 5px;
    box-shadow: 3px 3px 8px ${colors.lightBlue};
    border: 1px solid ${colors.blue};
    padding: 1rem;
  `
);

export const GroupName = styled.div(
  ({ theme: { colors } }) => css`
    color: ${colors.blue};
    font-size: 1.5rem;
    text-align: center;
    font-weight: bold;
    margin: 0 0.5rem 0.5rem;
  `
);

export const GroupWrapper = styled.div`
  display: flex;
  column-gap: 1rem;
`;

export const Children = styled.div`
  font-size: 1rem;
  margin: 0.3rem 0;

  &:hover {
    cursor: pointer;
    text-decoration: underline;
  }
`;
