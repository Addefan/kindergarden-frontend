import React from 'react';
import { Link } from 'routes';
import { PROFILE, GROUPS, DASHBOARD, PARENTS_KIDS } from 'config/routes';
import { useProfile } from 'hooks/state/profile';
import userHasAccess from 'roles/userHasAccess';
import { showGroupsButton, showAdministrationButton, showAnalyticsButton, showKidsPage } from 'roles/rules/pages';

import { Person } from '@styled-icons/bootstrap';
import { HeaderContainer, StyledNavbar, Title } from './styled';

export const Header = () => {

  const isShowGroupsButton = typeof window !== 'undefined' ? userHasAccess({ role: window.localStorage.getItem('role') }, showGroupsButton) : false;
  const isShowAdministrationButton = typeof window !== 'undefined' ? userHasAccess({ role: window.localStorage.getItem('role') }, showAdministrationButton) : false;
  const isShowAnalyticsButton = typeof window !== 'undefined' ? userHasAccess({ role: window.localStorage.getItem('role') }, showAnalyticsButton) : false;
  const isShowKidsPage = typeof window !== 'undefined' ? userHasAccess({ role: window.localStorage.getItem('role') }, showKidsPage) : false;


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

  const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem("accessToken") : '';

  return (
    <StyledNavbar className="navbar navbar-dark navbar-expand-lg header">
      <HeaderContainer className="container-fluid">
      <Link passHref route={isShowKidsPage ? PARENTS_KIDS.name : redirectUrl}>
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
                    <a className="nav-link" rel="noreferrer">Группы</a>
                  </Link>
                </li>
              )}
              {isShowAnalyticsButton &&
                <li className="nav-item">
                  <Link passHref route={DASHBOARD.pattern}>
                    <a className="nav-link" rel="noreferrer">Аналитика</a>
                  </Link>
                </li>
              }
              {isShowAdministrationButton &&
                <li className="nav-item">
                  <form method="post" action="http://api-ds.a.uenv.ru/admin/autologin/">
                    <input type="hidden" name="token" value={accessToken} />
                    <button type="submit" className="nav-link" style={{ background: 'none', border: 'none' }}>Управление</button>
                  </form>
                </li>
              }
            </ul>
            <ul className="navbar-nav d-flex">
                <li className="nav-item">
                  <Link passHref route={redirectUrl}>
                    <a className="nav-link d-flex align-items-center" rel="noreferrer">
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