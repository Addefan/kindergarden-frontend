import styled from "styled-components";
import { Button } from "react-bootstrap";
import theme from "../../../public/styles/theme";

const PieChartWidth = "400px";

export const ChartsWrapper = styled.div`
  min-height: calc(100vh - 8rem);
  padding: 2rem;
  display: flex;
  flex-direction: column;
`;

export const PieChartWrapper = styled.div`
  width: ${PieChartWidth};
`;

export const GroupAttendanceFormButton = styled(Button)`
  background-color: ${theme.colors.darkBlue};
  border-color: ${theme.colors.darkBlue};
`;
