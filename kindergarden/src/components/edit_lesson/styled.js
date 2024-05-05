import styled, { css } from "styled-components";
import { Button } from "react-bootstrap";

export const StyledButton = styled(Button)(
  ({ theme: { colors } }) => css`
    color: ${colors.white};
    margin-top: 2rem;
    border-color: ${colors.darkBlue};
    background: ${colors.darkBlue};

    &:hover {
      color: ${colors.white};
      border-color: ${colors.darkBlue};
      background: ${colors.darkBlue};
    }
  `
);
