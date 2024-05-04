import styled from "styled-components";

export const LinkTh = styled.th`
  cursor: pointer;
  text-decoration: underline;
`;

export const SelectContainer = styled.div`
  @media screen and (max-width: 660px) {
    display: block;
  }
`;

export const NameContainer = styled.div`
  .child-input {
    @media screen and (max-width: 440px) {
      min-width: auto;
    }
    @media screen and (min-width: 440px) {
      min-width: 300px;
    }
  }
`;

export const PrintArea = styled.div`
  @media print {
    .noScroll {
      overflow: hidden;
    }
  }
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
