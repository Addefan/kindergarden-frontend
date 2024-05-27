import styled from "styled-components";

export const BaseTableHead = styled.th`
  text-align: center;
`;

export const TableHeader = styled(BaseTableHead)`
  width: ${(props) => props.$width};
`;

export const TableHeader5 = styled(BaseTableHead)`
  width: 5%;
`;
export const TableHeader10 = styled(BaseTableHead)`
  width: 10%;
`;
export const TableHeader15 = styled(BaseTableHead)`
  width: 15%;
`;
export const TableHeader20 = styled(BaseTableHead)`
  width: 20%;
`;
export const BaseTableRow = styled.tr`
  text-align: center;
`;
