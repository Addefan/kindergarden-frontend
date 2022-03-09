import React  from 'react';
import { Link } from 'routes';
import { PARENTS_PAGE, EMPLOYEES_PROFILE, KIDS_GROUPS } from 'config/routes';
import { Person } from '@styled-icons/bootstrap';
import { HeaderContainer, StyledNavbar, Title } from './styled';

export const Header = () => {

  const role = localStorage.getItem("role");
  const redirectUrl = role === 'parent' ? PARENTS_PAGE.pattern : EMPLOYEES_PROFILE.pattern;

  return (
    <StyledNavbar className="navbar navbar-dark navbar-expand-lg">
      <HeaderContainer className="container-fluid">
      <Link passHref route={redirectUrl}>
        <Title className="navbar-brand">Детский сад КФУ</Title>
      </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor02"
                aria-controls="navbarColor02" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse"  id="navbarColor02">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <Link passHref route={KIDS_GROUPS.pattern}>
                <li className="nav-item">
                  <a className="nav-link">Группы</a>
                </li>
              </Link>
              <Link passHref route={KIDS_GROUPS.pattern}>
                <li className="nav-item">
                  <a className="nav-link">Аналитика</a>
                </li>
              </Link>
              <Link passHref route={KIDS_GROUPS.pattern}>
                <li className="nav-item">
                  <a className="nav-link">Управление</a>
                </li>
              </Link>
            </ul>
            <ul className="navbar-nav d-flex">
                <li className="nav-item">
                  <Link passHref route={redirectUrl}>
                    <a className="nav-link d-flex align-items-center">
                      <Person width={20} height={20} style={{ marginRight: '10px'}} /> 
                      Гвоздев Н.А.
                    </a>
                  </Link>
                </li>
            </ul>
        </div>
      </HeaderContainer>
    </StyledNavbar>
  )
};

export default Header;