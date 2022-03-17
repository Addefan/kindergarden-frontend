import React  from 'react';
import { Link } from 'routes';
import { PROFILE, GROUPS, KIDS_GROUPS } from 'config/routes';
import { useProfile } from 'hooks/state/profile';
import userHasAccess from 'roles/userHasAccess';
import { showGroupsButton } from 'roles/rules/pages';

import { Person } from '@styled-icons/bootstrap';
import { HeaderContainer, StyledNavbar, Title } from './styled';

export const Header = () => {

  const isShowGroupsButton = userHasAccess({role: window.localStorage.getItem('role')}, showGroupsButton);

  const redirectUrl = PROFILE.name;

  const { profile, isLoading } = useProfile();

  // TODO move outside
  const user = profile && !isLoading ? 
  `${profile?.last_name 
    && profile?.last_name[0].toUpperCase() + profile?.last_name.slice(1)}
    ${profile?.first_name 
    && `${profile?.first_name[0].toUpperCase()}.`}
    ${profile?.patronymic 
      && `${profile?.patronymic[0].toUpperCase()}.`}
  ` : '';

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
              {isShowGroupsButton && (
                <li className="nav-item">
                  <Link passHref route={GROUPS.pattern}>
                    <a className="nav-link" target="_blank" rel="noreferrer">Группы</a>
                  </Link>
                </li>
              )}
              <li className="nav-item">
                <Link passHref route={KIDS_GROUPS.pattern}>
                    <a className="nav-link" target="_blank" rel="noreferrer">Аналитика</a>
                </Link>
              </li>
              <li className="nav-item">
                <Link passHref route={KIDS_GROUPS.pattern}>
                  <a className="nav-link" target="_blank" rel="noreferrer">Управление</a>
                </Link>
              </li>
            </ul>
            <ul className="navbar-nav d-flex">
                <li className="nav-item">
                  <Link passHref route={redirectUrl}>
                    <a className="nav-link d-flex align-items-center" target="_blank" rel="noreferrer">
                      <Person width={20} height={20} style={{ marginRight: '10px'}} /> 
                        {user}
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