import React from "react";
import { Link } from 'routes';
import { PROFILE_PARENT } from 'config/routes';
import withAuthSecurity from 'hocs/withAuthSecurity';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import LogoutButton from 'components/shared/atoms/LogoutButton';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import EmployeesInfo from 'components/pages/employees/components/EmployeesInfo';

import { MainContent } from '../kid/components/LeftUserInfo/styled';
import { EmployeeInfo } from '../employees';
import { RoleButton } from '../parents/styled';

const ProfilePage = () => {
  const role = localStorage.getItem("role");

  const renderProfile = () => {
    switch(role) {
      case 'parent': {
        return (
          <MainContent>
            <>
              <Link route={PROFILE_PARENT.name} params={{name: 'mother'}}>
                <RoleButton>Данные матери</RoleButton>
              </Link>
              <Link route={PROFILE_PARENT.name} params={{name: 'father'}}>
                <RoleButton>Данные отца</RoleButton>
              </Link>
            </>
          </MainContent>
        )
      }
      default: {
        return (
          <>
            <UserInfoCard roleName={role === 'specialist' ? "Специалист" : "Администратор" } avatar='/image/img.png' fullName='Нигматуллина Ирина Александровна' />
            <EmployeesInfo data={EmployeeInfo} />
          </>
        )
      }
    }
  }

  return (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <LogoutButton />
          {renderProfile()}
        </MainContent>
      </MainWrapper>
    </>
  );
}

export default withAuthSecurity(ProfilePage);