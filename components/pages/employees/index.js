import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import UserInfoCard from 'components/shared/moleculs/UserInfoCard';
import AsideColumn from 'components/shared/moleculs/AsideColumn';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import { MainContent } from '../kid/components/LeftUserInfo/styled';
import EmployeesInfo from './components/EmployeesInfo';

const EmployeesPage = () => (
    <>
      <Header />
      <MainWrapper>
        <AsideColumn />
        <MainContent>
          <UserInfoCard avatar='/image/img.png' fullName='Нигматуллина Ирина Александровна' />
          <EmployeesInfo />
        </MainContent>
      </MainWrapper>
    </>
  )

export default withAuthSecurity(EmployeesPage);