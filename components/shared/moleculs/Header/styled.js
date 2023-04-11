import styled, { css } from 'styled-components';
import { Container, Navbar } from 'react-bootstrap';

export const StyledNavbar = styled(Navbar)`
    padding: 0;
`;

export const HeaderContainer = styled(Container)(
  ({ theme: { colors } }) => css`
    background: ${colors.darkBlue};
    min-width: 100%;
    height: 4rem;
    padding: 0 2rem;
`);

export const Title = styled(Navbar.Brand)(
  ({ theme: { colors } }) => css`
    font-weight: bold;
  
    &.navbar-brand {
      color: ${colors.white};
      
      &:hover {
        color: ${colors.white};
      }

      &:active {
        color: ${colors.white};
      }

      &:visited {
        color: ${colors.white};
      }
    }
`);

export const StyledImage = styled.img`
  height: 90%;
  padding-right: 0.5%;
`;
