import styled, { css } from 'styled-components';

export const Logout = styled.button(
  ({ theme: { colors } }) => css`
    @media screen and (max-width: 956px) {
        position: static;
        margin-bottom: 1rem;
    }
    @media screen and (min-width: 956px) {
        position: relative;
    }
    margin-top: 0.38rem;
    background: transparent;
    border: 2px solid ${colors.blue};
    color:  ${colors.blue};
    border-radius: 5px;
    padding: 0.5rem 1rem;
    left: 100%;
    
    &:hover {
      box-shadow: 0 0 2px rgba(0,0,0,0.5);
    }
`)
