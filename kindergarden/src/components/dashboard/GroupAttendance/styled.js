import styled from "styled-components";
import { Button } from "react-bootstrap";
import theme from "../../../../../public/styles/theme";

const PieChartWidth = "370px";

export const GroupAttendanceFormButton = styled(Button)`
  background-color: ${theme.colors.darkBlue};
  border-color: ${theme.colors.darkBlue};
`;

export const PieChartWrapper = styled.div`
  width: ${PieChartWidth};
`;

export const Title = styled.h3`
  font-weight: bold;
  margin: 1rem 0;
`;
