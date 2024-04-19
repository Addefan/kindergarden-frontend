import React from "react";
import { Link } from "routes";
import { PROFILE, PARENTS_PAGE, MAIN } from "config/routes";
import { useProfile } from "hooks/state/profile";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

import { Person } from "@styled-icons/bootstrap";
import { HeaderContainer, Title, StyledImage, StyledNavbar, LinTitle, HeaderButton } from "./styled";
import { HeaderLink } from "../../atoms/HeaderLink";
import { links } from "./data";
import { PARENT } from "../../../../roles/rolesMap";
import userHasAccess from "../../../../roles/userHasAccess";
import RedirectForm from "../RedirectForm/RedirectForm";
import { apiHost } from "../../../../hooks/utils";
import { showAdministrationButton } from "../../../../roles/rules/pages";

export const Header = () => {
  const logo = `/image/logo_circle.png`;
  const role = typeof window !== "undefined" ? window.localStorage.getItem("role") : "";
  const profileUrl = role === PARENT ? PARENTS_PAGE.name : PROFILE.name;
  const mainUrl = role === PARENT ? PARENTS_PAGE.name : MAIN.name;
  const isShowAdministrationButton = userHasAccess({ role }, showAdministrationButton);

  const { profile, isLoading } = useProfile();

  // TODO move outside
  const user =
    profile?.id && !isLoading
      ? `${profile?.last_name && profile?.last_name[0].toUpperCase() + profile?.last_name.slice(1)}
    ${profile?.first_name && `${profile?.first_name[0].toUpperCase()}.`}
    ${profile?.patronymic && `${profile?.patronymic[0].toUpperCase()}.`}
  `
      : "";

  return (
    <>
      <StyledNavbar expand="lg" variant="dark">
        <HeaderContainer className="noPrint">
          <Link passHref route={mainUrl}>
            <Title className="navbar-brand">
              <StyledImage alt="logo" src={logo} />
              Детский сад КФУ
            </Title>
          </Link>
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
                  />
                </li>
              )}
            </Nav>
            <ul className="navbar-nav d-flex">
              <Nav.Link className="nav-item">
                <Link passHref route={profileUrl}>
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
