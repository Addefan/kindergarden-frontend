import styled from "styled-components";
import {Col} from "react-bootstrap";
import {default as theme} from "../../../public/styles/theme"

export const NavigationCol = styled(Col)`
    width: 12rem;
    height: 8rem;  
    transition: 0.3s;
  
    :hover {
      background-color: ${theme.colors.vbBlue} !important;
    }
`

export const RedirectButton = styled.button`
    background: none;
    border: none;
    height: 100%;
    font-size: 1.25rem !important;
`
