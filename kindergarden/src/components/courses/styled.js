import styled from "styled-components";

export const LinkTh = styled.th`
  cursor: pointer;
  text-decoration: underline;
`;

export const StyledCell = styled.td`
  cursor: pointer;

  ${({ disabled }) =>
    disabled &&
    `
    background-color: gray !important;
    cursor: default;
  `}

  :hover {
    background-color: #94e8ff;
  }
`;
