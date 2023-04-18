import React from 'react';
import { Link } from 'routes';
import {
  PROFILE,
  GROUPS,
  DASHBOARD,
  PARENTS_KIDS,
  PARENTS_RESULTS,
  PARENTS_PAGE,
  COURSES,
  DIAGNOSTICS,
  SHOW_SCHEDULE,
  LESSON_HISTORY,
} from 'config/routes';
import { useProfile } from 'hooks/state/profile';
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
} from 'roles/rules/pages';

import { Person } from '@styled-icons/bootstrap';
import { useTestings } from '../../../../hooks/state/testings';
import { HeaderContainer, StyledNavbar, Title, StyledImage } from './styled';
import { Banner, BannerCarousel } from '../Banner/Banner';
import {apiHost} from "../../../../hooks/utils";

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
  const isShowScheduleButton = userHasAccess({role}, showScheduleButton)

  const redirectUrl = role === 'parent' ? PARENTS_PAGE.name : PROFILE.name;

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
    profile && !isLoading
      ? `${profile?.last_name && profile?.last_name[0].toUpperCase() + profile?.last_name.slice(1)}
    ${profile?.first_name && `${profile?.first_name[0].toUpperCase()}.`}
    ${profile?.patronymic && `${profile?.patronymic[0].toUpperCase()}.`}
  `
      : '';

  const accessToken = typeof window !== 'undefined' ? window.localStorage.getItem('accessToken') : '';

  return (
    <>
      <StyledNavbar className="navbar navbar-dark navbar-expand-lg header">
        <HeaderContainer className="container-fluid">
          <Link passHref route={isShowKidsPage ? PARENTS_KIDS.name : redirectUrl}>
            <>
            <StyledImage alt='logo' src={logo}/>
            <Title className="navbar-brand">Детский сад КФУ</Title>
            </>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarColor02"
            aria-controls="navbarColor02"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarColor02">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {isShowGroupsButton && (
                <li className="nav-item">
                  <Link passHref route={GROUPS.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Группы
                    </a>
                  </Link>
                </li>
              )}
              {isShowScheduleButton && (
                <li className="nav-item">
                  <Link passHref route={SHOW_SCHEDULE.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Расписание
                    </a>
                  </Link>
                </li>
              )}
              {isShowCoursesButton && (
                  <li className="nav-item">
                  <Link passHref route={COURSES.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Занятия
                    </a>
                  </Link>
                </li>
              )}
              {isShowDiagnosticsButton && (
                <li className="nav-item">
                  <Link passHref route={DIAGNOSTICS.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Диагностики
                    </a>
                  </Link>
                </li>
              )}
              {isShowLessonHistoryButton && (
                <li className="nav-item">
                  <Link passHref route={LESSON_HISTORY.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      История занятий
                    </a>
                  </Link>
                </li>
              )}
              {isShowAnalyticsButton && (
                <li className="nav-item">
                  <Link passHref route={DASHBOARD.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Аналитика
                    </a>
                  </Link>
                </li>
              )}
              {isShowAdministrationButton && (
                <li className="nav-item">
                  <form method="post" action={`${apiHost}/admin/autologin/`}>
                    <input type="hidden" name="token" value={accessToken} />
                    <button type="submit" className="nav-link" style={{ background: 'none', border: 'none' }}>
                      Управление
                    </button>
                  </form>
                </li>
              )}
              {isShowVisitiongButton && (
                <li className="nav-item">
                  <Link passHref route={PARENTS_KIDS.name}>
                    <a className="nav-link" rel="noreferrer">
                      Посещаемость
                    </a>
                  </Link>
                </li>
              )}
              {isShowKidsResultsPage && (
                <li className="nav-item">
                  <Link passHref route={PARENTS_RESULTS.pattern}>
                    <a className="nav-link" rel="noreferrer">
                      Результаты диагностик
                    </a>
                  </Link>
                </li>
              )}
            </ul>
            <ul className="navbar-nav d-flex">
              <li className="nav-item">
                <Link passHref route={redirectUrl}>
                  <a className="nav-link d-flex align-items-center" rel="noreferrer">
                    <Person width={20} height={20} style={{ marginRight: '10px' }} />
                    {user}
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </HeaderContainer>
      </StyledNavbar>
      {isShowCoursesButton && <BannerCarousel>{listTestings}</BannerCarousel>}
    </>
  );
};

export default Header;
