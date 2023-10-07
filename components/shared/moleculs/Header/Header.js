import React from 'react';
import { Link } from 'routes';
import {
  PROFILE,
  GROUPS,
  DASHBOARD,
  PARENTS_KIDS,
  PARENTS_RESULTS,
  PARENTS_PAGE,
  DIAGNOSTICS,
  SHOW_SCHEDULE,
  LESSON_HISTORY,
  ANALYTICS,
} from 'config/routes';
import { useProfile } from 'hooks/state/profile';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import userHasAccess from 'roles/userHasAccess';
import {
  showGroupsButton,
  showAdministrationButton,
  showAnalyticsButton,
  showKidsPage,
  showKidsResultsPage,
  showParentVisitingButton,
  showCoursesButton,
  showDiagnosticsButton,
  showLessonHistoryButton,
  showScheduleButton,
  showTestingSystemButton,
  showExploreDataButton,
} from 'roles/rules/pages';

import { Person } from '@styled-icons/bootstrap';
import { useTestings } from '../../../../hooks/state/testings';
import {HeaderContainer, Title, StyledImage, StyledNavbar, LinTitle} from './styled';
import { Banner, BannerCarousel } from '../Banner/Banner';
import {apiHost, apiHostTestingSystem} from "../../../../hooks/utils";

export const Header = () => {
  const logo = `/image/logo_circle.png`;
  const role = typeof window !== 'undefined' ? window.localStorage.getItem('role') : '';
  const { data } = useTestings();
  const isShowGroupsButton = userHasAccess({ role }, showGroupsButton);
  const isShowAdministrationButton = userHasAccess({ role }, showAdministrationButton);
  const isShowAnalyticsButton = userHasAccess({ role }, showAnalyticsButton);
  const isShowVisitiongButton = userHasAccess({ role }, showParentVisitingButton);
  const isShowKidsPage = userHasAccess({ role }, showKidsPage);
  const isShowKidsResultsPage = userHasAccess({ role }, showKidsResultsPage);
  const isShowCoursesButton = userHasAccess({ role }, showCoursesButton);
  const isShowDiagnosticsButton = userHasAccess({ role }, showDiagnosticsButton);
  const isShowLessonHistoryButton = userHasAccess({role}, showLessonHistoryButton);
  const isShowScheduleButton = userHasAccess({role}, showScheduleButton);
  const isShowTestingSystemButton = userHasAccess({role}, showTestingSystemButton);
  const isShowExploreDataButton = userHasAccess({role}, showExploreDataButton);
  const redirectUrl = role === 'parent' ? PARENTS_PAGE.name : PROFILE.name;

  let isShowBanner = false;
  if (Boolean(data.length) === true && isShowCoursesButton === true){
    isShowBanner = true
  }

  const { profile, isLoading } = useProfile();

  const listTestings = data.map((testing) =>
    testing.is_active ? (
      <BannerCarousel.Item>
        <Banner>
          Просим вас пройти&nbsp;
          <Banner.Link href={testing.url} target="_blank">
            <u>{testing.title}</u>
          </Banner.Link>
        </Banner>
      </BannerCarousel.Item>
    ) : null,
  );

  // TODO move outside
  const user =
    profile?.id && !isLoading
      ? `${profile?.last_name && profile?.last_name[0].toUpperCase() + profile?.last_name.slice(1)}
    ${profile?.first_name && `${profile?.first_name[0].toUpperCase()}.`}
    ${profile?.patronymic && `${profile?.patronymic[0].toUpperCase()}.`}
  `
      : '';

  const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : '';

  return (
    <>
      <StyledNavbar expand="lg" variant="dark">
        <HeaderContainer className="noPrint">
          <Link passHref route={isShowKidsPage ? PARENTS_KIDS.name : redirectUrl}>
            <Title className="navbar-brand">
              <StyledImage alt='logo' src={logo}/>
              Детский сад КФУ</Title>
          </Link>
         <Navbar.Toggle aria-controls="basic-navbar-nav" />
           <Navbar.Collapse className="collapse navbar-collapse" id="navbarColor02">
         <Nav className="me-auto">
              {isShowGroupsButton && (
                <Nav.Link className="nav-item">
                  <Link passHref route={GROUPS.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Посещаемость
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowScheduleButton && (
                 <Nav.Link className="nav-item">
                  <Link passHref route={SHOW_SCHEDULE.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Расписание
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}

              {isShowDiagnosticsButton && (
                <Nav.Link className="nav-item">
                  <Link passHref route={DIAGNOSTICS.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Диагностики
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowLessonHistoryButton && (
                <Nav.Link className="nav-item">
                  <Link passHref route={LESSON_HISTORY.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      История занятий
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowAnalyticsButton && (
                <Nav.Link className="nav-item">
                  <Link passHref route={DASHBOARD.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Аналитика
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowAdministrationButton && (
                <li className="nav-item" style={{marginTop: '0.5rem'}}>
                  <form method="post" action={`${apiHost}/admin/autologin/`}>
                    <input type="hidden" name="token" value={accessToken} />
                    <button type="submit" className="nav-link" style={{ background: 'none', border: 'none' }}>
                      Управление
                    </button>
                  </form>
                </li>
              )}
              {isShowVisitiongButton && (
                <Nav.Link className="nav-item">
                  <Link passHref route={PARENTS_KIDS.name}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Посещаемость
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowKidsResultsPage && (
                <Nav.Link className="nav-item">
                  <Link passHref route={PARENTS_RESULTS.pattern}>
                    <LinTitle className="nav-link" rel="noreferrer">
                      Результаты диагностик
                    </LinTitle>
                  </Link>
                </Nav.Link>
              )}
              {isShowTestingSystemButton && (
                <li className="nav-item" style={{marginTop: '0.5rem'}}>
                  <form action={`${apiHostTestingSystem}/login/`}>
                    <input type="hidden" name="token" value={accessToken} />
                    <button type="submit" className="nav-link" style={{ background: 'none', border: 'none' }}>
                      Система тестирования
                    </button>
                  </form>
                </li>
              )}
           {isShowExploreDataButton && (
               <Nav.Link className="nav-item">
                 <Link passHref route={ANALYTICS.pattern}>
                   <LinTitle className="nav-link" rel="noreferrer">
                     Аналитика руководителя
                   </LinTitle>
                 </Link>
               </Nav.Link>
           )}
            </Nav>
            <ul className="navbar-nav d-flex">
              <Nav.Link className="nav-item">
                <Link passHref route={redirectUrl}>
                  <LinTitle className="nav-link d-flex align-items-center" rel="noreferrer">
                    <Person width={20} height={20} style={{ marginRight: '10px' }} />

                    {user}
                  </LinTitle>
                </Link>
              </Nav.Link>
            </ul>
           </Navbar.Collapse>
        </HeaderContainer>
      </StyledNavbar>
      { isShowBanner && <BannerCarousel>{listTestings}</BannerCarousel>}
    </>
  );
};

export default Header;
