import styled, { css } from "styled-components";
import { Container, Navbar } from "react-bootstrap";

export const StyledNavbar = styled(Navbar)`
    padding: 0;
    @media print {
        .noPrint {
            display: none;
        }
`;

export const HeaderContainer = styled(Container)(
  ({ theme: { colors } }) => css`
    background: ${colors.darkBlue};
    min-width: 100%;
    padding: 0 2rem;
  `
);

export const Title = styled(Navbar.Brand)(
  ({ theme: { colors } }) => css`
    font-weight: bold;
    margin-top: 1rem;
    margin-bottom: 1rem;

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
  `
);

export const LinTitle = styled.span`
  font-weight: normal;
`;

export const StyledImage = styled.img`
  height: 2.5rem;
  padding-right: 0.7rem;
`;

export const HeaderButton = styled.button`
  background: none;
  border: none;

  @media (min-width: 992px) {
    margin-left: 0.5rem;
  }
`;
