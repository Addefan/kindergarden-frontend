import styled, {css} from "styled-components";

export const EditButton = styled.button(
  ({ theme: { colors } }) => css`
    @media screen and (max-width: 956px) {
        position: static;
        margin-bottom: 2rem;
        margin-top: 0.4rem;
        right: -50%;
    }

    @media screen and (min-width: 565px) {
        position: static;
        margin-left: 1rem;
    }
    
    @media screen and (max-width: 1420px) {
        right: -56%;
    }
    @media screen and (min-width: 1420px) {
        right: -75%;
    }
    @media screen and (min-width: 956px) {
        position: relative;
    }
    // left: 10%
    // top: 7.5rem;
    background: transparent;
    border: 2px solid ${colors.darkBlue};
    color: ${colors.darkBlue};
    border-radius: 4px;
    padding: 0.5rem 1rem;
    width: 11rem;
    text-align: center;
`)