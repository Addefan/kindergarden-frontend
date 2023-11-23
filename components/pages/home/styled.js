import styled from "styled-components";
import {Col} from "react-bootstrap";
import {default as theme} from "../../../public/styles/theme"

export const NavigationCol = styled(Col)`
    width: 10rem;
    height: 8rem;
  
    :hover {
      background-color: ${theme.colors.vbBlue} !important;
    }
`