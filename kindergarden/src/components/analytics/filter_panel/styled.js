import styled from "styled-components";
import { Button } from "react-bootstrap";
import theme from "@/assets/theme.js";

export const ReportFormButton = styled(Button)`
  width: max-content;
`;

export const ReportFilterFormButton = styled(ReportFormButton)`
  background-color: ${theme.colors.darkBlue};
  border-color: ${theme.colors.darkBlue};
`;
