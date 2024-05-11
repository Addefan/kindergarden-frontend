import styled from "styled-components";

export const button = styled.th`
  margin-top: 5px;
`;

export const PrintArea = styled.div`
  @media print {
    .noPrint {
      display: none;
    }
  }
`;
