import styled from "styled-components";
import { Button } from "react-bootstrap";
import theme from "../../../../public/styles/theme";

export const ReportFormButton = styled(Button)`
  background-color: ${theme.colors.darkBlue};
  border-color: ${theme.colors.darkBlue};
  width: max-content;
`;
