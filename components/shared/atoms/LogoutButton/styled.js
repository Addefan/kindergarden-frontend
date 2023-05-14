import styled, { css } from 'styled-components';

export const Logout = styled.button(
  ({ theme: { colors } }) => css`
    @media screen and (max-width: 440px) {
        position: static;
        margin-bottom: 1rem;
    }
    @media screen and (min-width: 440px) {
        position: absolute;
    }
    background: transparent;
    border: 2px solid ${colors.blue};
    color:  ${colors.blue};
    border-radius: 5px;
    position: absolute;
    padding: 0.5rem 1rem;
    top: 7.5rem;
    right: 5rem;
    
    &:hover {
      box-shadow: 0 0 2px rgba(0,0,0,0.5);
    }
`)
