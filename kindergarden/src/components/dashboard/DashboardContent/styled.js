import styled from "styled-components";

export const FullWidth = styled.div`
  width: 100%;
`;

export const ChartsWrapper = styled.div`
  margin: 3rem 2rem;
  overflow: auto;
`;

export const FlexDiv = styled.div`
  display: flex;
  column-gap: 10rem;
  row-gap: 4rem;
  flex-wrap: wrap;
  justify-content: ${({ justifyContent }) => justifyContent || "flex-start"};
`;
