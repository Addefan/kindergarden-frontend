import styled, { css } from "styled-components";

export const DiagnosticBlock = styled.div(
  ({ theme: { colors } }) => css`
    border-radius: 7px;
    border: 2px solid ${colors.darkBlue};
    color: ${colors.darkBlue};
    padding: 1rem 1.4rem;
    margin: 10px 0;
  `
);

export const MyBtnBase = styled.button`
  padding: 5px 15px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid;
  border-radius: 5px;
`;

export const MyBtnModalClose = styled(MyBtnBase)`
  background: #6c757d;
`;

export const MyBtn = styled(MyBtnBase)`
  background: rgba(40, 93, 156, 0.55);
`;

export const MyBtnActive = styled(MyBtnBase)`
  background: #285d9c;
`;

export const MyBtnDay = styled(MyBtnBase)`
  background: rgba(138, 136, 136, 0.15);
  height: 55px;
  width: 50px;
  color: black;
  border: 1px solid white;
`;

export const MyBtnDayActive = styled(MyBtnDay)`
  background: rgba(138, 136, 136, 0.52);
`;

export const MyBtnTime = styled(MyBtnBase)`
  background: white;
  height: 35px;
  width: 70px;
  border: 1px solid #285d9c;
  margin: 1px;
  color: #285d9c;
  &:hover {
    color: white;
    background: #285d9c;
  }
`;

export const MyBtnTimeActive = styled(MyBtnTime)`
  color: white;
  background: #285d9c;
`;

export const MyHref = styled.span`
  cursor: pointer;
`;
