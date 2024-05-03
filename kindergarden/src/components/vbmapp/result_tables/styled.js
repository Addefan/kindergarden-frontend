import styled, { css } from "styled-components";

export const Wrapper = styled.div``;

export const HeaderItem = styled.div(
  ({ theme: { colors } }) => css`
    flex: 1 1 20%;
    text-align: center;
    background: ${colors.darkBlue};
    color: white;
    width: 10rem;
    max-width: 10rem;
    min-width: 10rem;
    text-transform: uppercase;
    padding: 0.5rem 0;
    border: 1px solid ${colors.black};
  `
);

export const HeaderItemTest = styled.div(
  ({ theme: { colors } }) => css`
    flex: 1 1 20%;
    text-align: center;
    background: ${colors.darkBlue};
    color: white;
    text-transform: uppercase;
    padding: 0.5rem 0;
    border: 1px solid ${colors.black};
  `
);

export const SmallHeaderItem = styled.div(
  ({ theme: { colors } }) => css`
    flex: 1 1 20%;
    max-width: 1.5rem;
    padding-top: 1rem;
    text-align: center;
    color: white;
    background: ${colors.darkBlue};
  `
);

export const TableData = styled.div(
  ({ theme: { colors } }) => css`
    flex: 1 1 20%;
    text-align: center;
    color: black;
    padding: 0.5rem 0;
    border: 1px solid ${colors.black};
  `
);

export const TableRow = styled.div`
  display: flex;
  width: 100%;
  border: none;
`;

export const TableContainer = styled.div`
  // max-width: 70%;
  margin: 1rem 0;
`;

export const Table = styled.div`
  width: 100%;
`;

export const Title = styled.div`
  font-weight: bold;
  font-size: 2rem;
`;
