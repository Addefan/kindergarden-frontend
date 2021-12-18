import React from 'react';
import withAuthSecurity from 'hocs/withAuthSecurity';

import { MainWrapper } from 'components/shared/atoms/MainWrapper/styled';
import Header from 'components/shared/moleculs/Header';
import KidsColumn from '../components/KidsColumn';
import MainContent from '../components/MainContent';

const DashboardPage = () => (
  <>
    <Header />
    <MainWrapper>
      <KidsColumn />
      <MainContent />
    </MainWrapper>
  </>
)

export default withAuthSecurity(DashboardPage);
