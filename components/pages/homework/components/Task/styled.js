import styled, { css } from "styled-components";

export const TaskTitle = styled.th`
  font-size: 2rem;
  font-weight: normal;
`;

export const FileName = styled.span`
  display: inline-block;
  font-weight: bold;
  margin-bottom: 1rem;
`;

export const FileWrapper = styled.div`
  a {
    margin-left: 0.5rem;
  }
`;

export const TaskBody = styled.div`
  margin: 1.5rem 0 1rem;
`;

export const Button = styled.div(
  ({ theme: { colors } }) => css`
    position: absolute;
    top: 10rem;
    right: 15rem;
    color: ${colors.gray};
    border-color: ${colors.gray};

    &:hover {
      background: transparent;
      color: ${colors.gray};
      border-color: ${colors.gray};
    }
  `
);
