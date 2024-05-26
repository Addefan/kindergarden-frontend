import { useContext } from "react";
import {
  HeaderButton,
  HeaderContainer, LinTitle,
  StyledImage,
  StyledNavbar,
  Title,
} from "@/components/shared/header/styled.js";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { Person } from "@styled-icons/bootstrap";
import AuthContext from "@/contexts/AuthContext.jsx";
import { PARENT } from "@/router/rules/rolesMap.js";
import { MAIN, PROFILE } from "@/router/index.jsx";
import userHasAccess from "@/services/hasAccess.js";
import { showAdministrationButton } from "@/router/rules/elements.js";
import { Link } from "react-router-dom";
import { links } from "@/components/shared/header/data/index.js";
import { apiHost } from "@/services/consts.js";
import RedirectForm from "@/components/shared/redirect_form/RedirectForm.jsx";
import HeaderLink from "@/components/shared/header/header_link/HeaderLink.jsx";

const Header = () => {
  const logo = `/image/logo_circle.png`;
  const { role, profile, isProfileLoading } = useContext(AuthContext);
  const mainUrl = role === PARENT ? PROFILE.path : MAIN.path;
  const isShowAdministrationButton = userHasAccess({ role }, showAdministrationButton);

  // TODO move outside
  const user =
    profile?.id && !isProfileLoading
      ? `${profile?.last_name && profile?.last_name[0].toUpperCase() + profile?.last_name.slice(1)}
    ${profile?.first_name && `${profile?.first_name[0].toUpperCase()}.`}
    ${profile?.patronymic && `${profile?.patronymic[0].toUpperCase()}.`}
  `
      : "";

  return (
    <>
      <StyledNavbar expand="lg" variant="dark">
        <HeaderContainer className="noPrint">
          <Title>
            <Link className="navbar-brand" to={mainUrl}>
              <StyledImage alt="logo" src={logo} />
              Детский сад КФУ
            </Link>
          </Title>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse className="collapse navbar-collapse" id="navbarColor02">
            <Nav className="me-auto">
              {links.map(
                ({ title, link, permission, external }, index) =>
                  userHasAccess({ role }, permission) && (
                    <HeaderLink key={index} title={title} link={link} external={external} />
                  )
              )}
              {isShowAdministrationButton && (
                <li className="nav-item my-2">
                  <RedirectForm
                    method="post"
                    redirectURL={`${apiHost}/admin/autologin/`}
                    Button={<HeaderButton className="nav-link">Управление</HeaderButton>}
                    next="/admin"
                    className="w-100 h-100 d-flex align-content-center justify-content-center"
                  />
                </li>
              )}
            </Nav>
            <ul className="navbar-nav d-flex">
              <Nav.Link className="nav-item">
                <Link to={PROFILE.path}>
                  <LinTitle className="nav-link d-flex align-items-center" rel="noreferrer">
                    <Person width={20} height={20} style={{ marginRight: "10px" }} />
                    {user}
                  </LinTitle>
                </Link>
              </Nav.Link>
            </ul>
          </Navbar.Collapse>
        </HeaderContainer>
      </StyledNavbar>
    </>
  );
};

export default Header;