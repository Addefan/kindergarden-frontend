import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import Header from 'components/shared/moleculs/Header';
import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import AsideColumn from 'components/shared/moleculs/AsideColumn';
import EmployeesChart from './components/EmployeesChart/EmployeesChart';

const EmployeesDashboardPage = () => (
  <>
    <Header />
    <MainWrapper>
      <AsideColumn />
      <EmployeesChart />
    </MainWrapper>
  </>
)

export default withAuthSecurity(EmployeesDashboardPage);